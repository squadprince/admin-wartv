export const usersData = [
    {
        id:"u1",
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        avatar: "https://i.pravatar.cc/150?img=1",
        // ✅ NEW FIELDS
        lastLogin: "22 Apr 2026, 5:30 PM",
        ip: "192.168.1.1",
        riskScore: 65,
        walletFrozen: false,
        balance: 12000,
        status: "active",

        stats: {
            totalBets: 120,
            wins: 70,
            losses: 50,
            profit: 5000,
            adminProfit: 2000,
        },

        activity: [
            { type: "bet", market: "Match Winner", tournament: "IPL", amount: 500 },
            { type: "deposit", amount: 2000 },
            { type: "withdrawal", amount: 1000 },
        ],
    },
];