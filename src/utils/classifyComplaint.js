const urgentKeywords = [
  "broken",
  "water",
  "water cooler",
  "water freezer",
  "light",
  "fan",
  "washroom",
  "mess food",
  "window glass",
];

const mediumKeywords = [
  "hostel",
  "wifi",
  "hostel wifi",
  "projector",
  "stairs",
  "window",
  "curtain",
  "library",
];

export const classifyComplaint =
  (
    title,
    description
  ) => {
    const text =
      `${title} ${description}`.toLowerCase();

    let priority =
      "Not Urgent";

    // Urgent
    const urgent =
      urgentKeywords.some(
        (keyword) =>
          text.includes(
            keyword
          )
      );

    // Medium
    const medium =
      mediumKeywords.some(
        (keyword) =>
          text.includes(
            keyword
          )
      );

    if (urgent) {
      priority =
        "Urgent";
    } else if (
      medium
    ) {
      priority =
        "Medium";
    }

    return priority;
  };