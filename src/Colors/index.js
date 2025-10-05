export   const getProgressColor = (progress) => {
    if (progress === 0) {
      return {
        "--progress-color": " rgb(110, 109, 109)",
      };
    } else if (progress < 40) {
      return {
        "--progress-color": "rgba(252, 69, 69, 1)",
      };
    } else if (progress < 70) {
      return {
        "--progress-color": "rgb(193, 220, 18)",
      };
    } else {
      return {
        "--progress-color": "rgba(29, 253, 74, 1)",
      };
    }
  };