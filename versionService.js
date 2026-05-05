exports.getVersion = (tool) => {
    return {
      current: tool.version || "1.0.0",
      latest: "2.0.0"
    };
  };