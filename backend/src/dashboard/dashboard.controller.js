import TransactionModel from "../transaction/transaction.model.js";

// This file will contain the controller functions for the dashboard routes.
export const getReport = async (req,res) => {
    try{
        const {id, role} = req.user; // Assuming the user ID is available in the request object after authentication middleware
        let transactions = [];
        if(role === "admin"){
            transactions = await TransactionModel.find().lean();
        } else {
            transactions = await TransactionModel.find({userId : id}).lean();
        }

        

        let totalCredit = 0;        // Initialize total credit and debit variables to calculate the report
        let totalDebit = 0;         // Loop through the transactions to calculate total credit and debit amounts

        // Calculate total credit and debit amounts from the transactions
        transactions.forEach((txn) => {
            if (txn.transactionType === "cr") {
                totalCredit += txn.amount;
            } else if (txn.transactionType === "dr") {
                totalDebit += txn.amount;
            }
        });

        // Calculate total transactions and current balance for the dashboard report
        const totalTransaction = transactions.length; // Calculate total number of transactions
        const balance = totalCredit - totalDebit; // Calculate current balance
 
        const estimate = (value) => Math.floor(value + value * 0.15); // Function to calculate estimated value with a 15% increase
        
        // console.log(transactions);

        //daily chart (last 30 days)
        const dailyMap = {}; // Initialize a map to store daily transaction totals for the last 30 days};

        // Loop through the transactions to populate the dailyMap with transaction counts for the last 30 days
        transactions.forEach((txn) => {
            const date = new Date(txn.createdAt).toISOString().slice(0,10); // Get the date in YYYY-MM-DD format
            dailyMap[date] = (dailyMap[date] || 0) + txn.amount // Increment the count for the corresponding date in the dailyMap
        });

        // Create an array of the last 30 days with their corresponding transaction totals for the dashboard chart
        const last30Days = [];
          for (let i = 29; i >=0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateSTR = d.toISOString().slice(0,10);
            last30Days.push({
                date: dateSTR,
                total: dailyMap[dateSTR] || 0, // Get the total transactions for the date from the dailyMap or default to 0
            });
          }

      res.status(200).json({
        summary : {
            totalTransaction,
            totalCredit,
            totalDebit,
            balance,

            totalTransactionsEstimate : estimate(totalTransaction),
            totalCreditEstimate : estimate(totalCredit),
            totalDebitEstimate : estimate(totalDebit),
            balanceEstimate : estimate(balance),
        },
        chart : last30Days
      });
    }
    catch(err){
        res.status(500).json({
            message: err.message || "Internal server error.",
        });

    }
};