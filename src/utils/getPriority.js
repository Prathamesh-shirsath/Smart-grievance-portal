export const getPriority =
    (title, description) => {
        const text =
            `${title} ${description}`.toLowerCase();

        const urgentKeywords =
            [
                "broken",
                "water",
                "water cooler",
                "water freezer",
                "fan",
                "light",
                "washroom",
                "mess food",
                "projector",
                "electric",
                "wifi",
                "hostel wifi",
            ];

        const mediumKeywords =
            [
                "window",
                "window glass",
                "curtain",
                "books",
                "library",
                "stairs",
                "hostel",
                "cse",
            ];

        // urgent
        const isUrgent =
            urgentKeywords.some(
                (keyword) =>
                    text.includes(
                        keyword
                    )
            );

        if (isUrgent) {
            return "Urgent";
        }

        // medium
        const isMedium =
            mediumKeywords.some(
                (keyword) =>
                    text.includes(
                        keyword
                    )
            );

        if (isMedium) {
            return "Medium";
        }

        return "Not Urgent";
    };