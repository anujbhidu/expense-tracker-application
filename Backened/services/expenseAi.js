/**
 * Hybrid AI + rule-based expense category suggestion
 * Node.js v20+ me built-in fetch use ho raha hai
 */

const rules = [
  { keywords: ["uber", "bus", "train", "flight", "taxi"], category: "Transport" },
  { keywords: ["pizza", "burger", "restaurant", "coffee","fried rice"], category: "Food" },
  { keywords: ["movie", "netflix", "game", "cinema"], category: "Entertainment" },
  { keywords: ["doctor", "hospital", "medicine", "clinic"], category: "Health" },
  { keywords: ["bill", "electricity", "water", "internet"], category: "Bills" },
  { keywords: ["shopping", "mall", "clothes", "store"], category: "Shopping" }
];

export const aiSuggestCategory = async (description) => {
  try {
    if (!description || description.trim() === "") {
      return { category: "Other", confidence: null, source: "rule" };
    }

    const text = description.toLowerCase();

    // 🔹 Step 1: Rule-based keyword matching
    for (let rule of rules) {
      if (rule.keywords.some(k => text.includes(k))) {
        return { category: rule.category, confidence: 1, source: "rule" };
      }
    }

    // 🔹 Step 2: HuggingFace AI call
    const API_URL = "https://api-inference.huggingface.co/models/facebook/bart-large-mnli";
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        inputs: description,
        parameters: {
          candidate_labels: ["Food", "Transport", "Shopping", "Entertainment", "Health", "Bills", "Other"]
        }
      })
    });

    const result = await response.json();

    if (result && result.labels && result.labels.length > 0) {
      return {
        category: result.labels[0],
        confidence: result.scores[0],
        source: "ai"
      };
    }

    // 🔹 Step 3: Fallback
    return { category: "Other", confidence: null, source: "rule" };

  } catch (error) {
    console.error("AI Error:", error.message);
    return { category: "Other", confidence: null, source: "rule" };
  }
};
