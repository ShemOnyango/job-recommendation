export const getRecommendedCourses = (job, courses) => {
  const jobKeywords = job.area
    .toLowerCase()
    .split(/[\s,()]+/)
    .filter((k) => k.length > 2);
  const riskLevel = job.risk;

  const scoredCourses = courses.map((course) => {
    let score = 0;

    // Direct keyword matching
    jobKeywords.forEach((keyword) => {
      course.keywords.forEach((courseKeyword) => {
        if (
          courseKeyword.includes(keyword) ||
          keyword.includes(courseKeyword)
        ) {
          score += 3;
        }
      });
    });

    // Title matching
    jobKeywords.forEach((keyword) => {
      if (course.title.toLowerCase().includes(keyword)) {
        score += 2;
      }
    });

    // Risk-based recommendations
    if (riskLevel > 60) {
      // High-risk jobs get data science and analytics priority
      if (
        course.keywords.includes("data science") ||
        course.keywords.includes("analytics") ||
        course.keywords.includes("automation") ||
        course.keywords.includes("ai")
      ) {
        score += 5;
      }
      if (course.category === "Technical") {
        score += 2;
      }
    } else if (riskLevel < 20) {
      // Low-risk tech jobs get advanced courses
      if (
        jobKeywords.some((k) =>
          ["computer", "engineering", "technology"].includes(k)
        )
      ) {
        if (
          course.keywords.includes("machine learning") ||
          course.keywords.includes("ai") ||
          course.keywords.includes("advanced")
        ) {
          score += 4;
        }
      }
    }

    // Domain-specific bonuses
    if (job.area.toLowerCase().includes("business")) {
      if (
        course.title.includes("Business Intelligence") ||
        course.keywords.includes("business")
      ) {
        score += 3;
      }
    }
    if (job.area.toLowerCase().includes("journalism")) {
      if (course.title.includes("Data Journalism")) {
        score += 5;
      }
    }
    if (
      job.area.toLowerCase().includes("banking") ||
      job.area.toLowerCase().includes("finance")
    ) {
      if (
        course.title.includes("Banking") ||
        course.title.includes("Finance")
      ) {
        score += 5;
      }
    }

    return { ...course, score };
  });

  return scoredCourses
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .filter((c) => c.score > 0);
};
