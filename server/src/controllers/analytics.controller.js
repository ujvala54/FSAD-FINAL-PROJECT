const Issue = require("../models/Issue");
const Service = require("../models/Service");
const Feedback = require("../models/Feedback");

async function dashboard(req, res) {
  const [issueByStatus, issueByCategory, servicesByType, feedbackAgg] = await Promise.all([
    Issue.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Issue.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 10 }]),
    Service.aggregate([{ $group: { _id: "$type", count: { $sum: 1 } } }]),
    Feedback.aggregate([{ $group: { _id: null, avgRating: { $avg: "$rating" }, total: { $sum: 1 } } }]),
  ]);

  res.json({
    issueByStatus,
    issueByCategory,
    servicesByType,
    feedback: feedbackAgg[0] || { avgRating: 0, total: 0 },
  });
}

module.exports = { dashboard };

