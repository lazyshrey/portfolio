"use server";

export async function sendContactMessage(email: string, message: string) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error("DISCORD_WEBHOOK_URL is not configured on the server.");
    return { success: false, error: "Contact service is temporarily misconfigured." };
  }

  const cleanEmail = email?.trim() || "";
  const cleanMessage = message?.trim() || "";

  if (!cleanEmail || !cleanMessage) {
    return { success: false, error: "Email and message are required." };
  }

  // Basic email pattern check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    return { success: false, error: "Please provide a valid email address." };
  }

  // Prevent Discord 2000 character limit overflow and escape codeblock backticks
  const truncatedMessage = cleanMessage.slice(0, 1500).replace(/```/g, "'''");

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        content: `<@694480378769178645> **New Portfolio Message!**\n\n**From:** \`${cleanEmail}\`\n**Message:**\n\`\`\`\n${truncatedMessage}\n\`\`\``,
        allowed_mentions: {
          parse: [], // Disallows @everyone, @here, and role pings
          users: ["694480378769178645"], // Only allows pinging your specific user ID
        },
      }),
    });

    if (response.ok) {
      return { success: true };
    } else {
      const errorText = await response.text();
      console.error(`Discord webhook error: ${response.status} - ${errorText}`);
      return { success: false, error: "Failed to transmit message via Discord." };
    }
  } catch (error) {
    console.error("Error calling Discord webhook:", error);
    return { success: false, error: "An unexpected error occurred while sending the message." };
  }
}
