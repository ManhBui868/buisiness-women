export const generateCaption = async (product: string, customer: string, feature: string) => {
  try {
    const response = await fetch("/api/generate-caption", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ product, customer, feature }),
    });
    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Error generating caption:", error);
    return "Sorry, I couldn't generate a caption right now. Please try again.";
  }
};

export const generateSlogan = async (product: string) => {
  try {
    const response = await fetch("/api/generate-slogan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ product }),
    });
    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Error generating slogan:", error);
    return "Quality you can trust";
  }
};

export const generateReply = async (question: string, context: string = "") => {
  try {
    const response = await fetch("/api/generate-reply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question, context }),
    });
    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Error generating reply:", error);
    return "Thank you for your message! I will get back to you shortly.";
  }
};
