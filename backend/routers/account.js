const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Account = require("../models/Account");
const authMiddleware = require("../middleware");

router.post("/transfer", authMiddleware, async (req, res) => {
    const { amount, to } = req.body;

    const account = await Account.findOne({
        user: req.userId
    });
      
    if (account.balance < amount) {
        return res.status(400).json({
            message: "Insufficient balance"
        })
    }

    const toAccount = await Account.findOne({
        user: to
    });
    console.log(account);
      console.log(toAccount);
    console.log("after");
    if (!toAccount) {
        return res.status(400).json({
            message: "Invalid account"
        })
    }

    const sender = await Account.updateOne({
        user: req.userId
    }, {
        $inc: {
            balance: -amount
        }
    })

    const reciever = await Account.updateOne({
        user: to
    }, {
        $inc: {
            balance: amount
        }
    })
    const account1 = await Account.findOne({
        user: req.userId
    });
    const toAccount1 = await Account.findOne({
        user: to
    });
      console.log(account1);
      console.log(toAccount1);
    res.json({
        message: "Transfer successful"
    })
});

router.get("/balance",authMiddleware, async (req,res)=>{
  const account = await Account.findOne({
        user: req.userId
    });
    res.status(201).json({
      balance: account.balance
    })
})

module.exports = router;
