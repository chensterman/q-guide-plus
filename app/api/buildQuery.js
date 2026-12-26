const FILTERS = {
    "courseSummary.catalog": "regex",
    "courseSummary.title": "regex",
    "courseSummary.instructor": "regex",
    "courseSummary.department": "exact",
    "courseSummary.term": "exact",
    "courseStat.enrollment": "range",
    "courseStat.responses": "range",
    "courseRating.overall": "range",
    "courseRating.materials": "range",
    "courseRating.assignments": "range",
    "courseRating.feedback": "range",
    "courseRating.section": "range",
    "instructorRating.overall": "range",
    "instructorRating.lectures": "range",
    "instructorRating.accessibility": "range",
    "instructorRating.enthusiasm": "range",
    "instructorRating.encouragement": "range",
    "instructorRating.feedback": "range",
    "instructorRating.returning": "range",
    "courseEval.recommend": "range",
    "courseEval.workload": "range",
    "courseEval.sentiment": "range",
};

function firstValue(value) {
    if (Array.isArray(value)) {
        return value[0];
    }
    return value;
}

function escapeRegex(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default function buildQuery(params) {
    const query = {};

    Object.entries(params || {}).forEach(([key, rawValue]) => {
        const value = firstValue(rawValue);
        if (value === undefined || value === null || value === "") {
            return;
        }

        if (key.endsWith(".min") || key.endsWith(".max")) {
            const path = key.slice(0, key.lastIndexOf("."));
            if (FILTERS[path] !== "range") {
                return;
            }

            const number = Number(value);
            if (!Number.isFinite(number)) {
                return;
            }

            if (!query[path]) {
                query[path] = {};
            }
            if (key.endsWith(".min")) {
                query[path].$gte = number;
            } else {
                query[path].$lte = number;
            }
            return;
        }

        const kind = FILTERS[key];
        if (kind === "regex") {
            query[key] = { $regex: escapeRegex(value), $options: "i" };
        } else if (kind === "exact") {
            query[key] = String(value);
        }
    });

    return query;
}
