import * as fs from "node:fs";
import * as path from "node:path";

const alert = {
  time: "2:03 a.m",
  amount: "$86.40",
  merchant: "Definitely A Real Gym (Annual, Non-Refundable)",
  balance: "$41.12",
};

const text = `Alert: ${alert.amount} to '${alert.merchant}' at ${alert.time}. Balance ${alert.balance}; your dignity has entered overdraft protection.`;

const out = path.join("/output", "entry.txt");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, text + "\n", "utf8");
console.log(text.length);
