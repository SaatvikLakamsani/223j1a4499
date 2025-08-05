export async function Log(stack, level, pkg, message) {
  const logPayload = {
    stack,
    level,
    package: pkg,
    message,
  };

  try {
    await fetch("https://20.244.56.144/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(logPayload),
    });

    console.log("Log sent:", logPayload);
  } catch (error) {
    console.warn("Failed to send log:", logPayload, error);
  }
}
