const Vote = require('../models/Vote');
const User = require('../models/User');

exports.submitVote = async (req, res) => {
    try {
        const { option } = req.body;
        const userId = req.user.userId;

        const user = await User.findById(userId);
        if (user.hasVoted) return res.status(403).json({ message: 'User has already voted' });

        await Vote.create({ userId, option });
        await User.findByIdAndUpdate(userId, { hasVoted: true });

        res.status(200).json({ message: 'Vote submitted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getResults = async (req, res) => {
    try {
        const results = await Vote.aggregate([
            { $group: { _id: "$option", count: { $sum: 1 } } }
        ]);

        const formattedResults = {
            Option1: 0,
            Option2: 0,
            Option3: 0
        };

        results.forEach(r => {
            formattedResults[r._id] = r.count;
        });

        res.json(formattedResults);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getUserStatus = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);
        res.json({ hasVoted: user.hasVoted });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};