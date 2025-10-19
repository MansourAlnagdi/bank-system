import inquirer from "inquirer";
import fetch from "node-fetch";

const API_URL = "http://localhost:3000";

async function mainMenu() {
  const { action } = await inquirer.prompt([
    {
      type: "list",
      name: "action",
      message: "🏦 Choose an operation:",
      choices: [
        "1. Create Account",
        "2. Deposit",
        "3. Withdraw",
        "4. Transfer",
        "5. Show Transactions",
        "6. Exit",
      ],
    },
  ]);

  switch (action) {
    case "1. Create Account":
      await createAccount();
      break;
    case "2. Deposit":
      await deposit();
      break;
    case "3. Withdraw":
      await withdraw();
      break;
    case "4. Transfer":
      await transfer();
      break;
    case "5. Show Transactions":
      await showTransactions();
     break;

    case "6. Exit":
      console.log("👋 Goodbye!");
      process.exit();
  }

  await mainMenu();
}

// ====== Functions ======

async function createAccount() {
  const { name, password } = await inquirer.prompt([
    { type: "input", name: "name", message: "Customer name:" },
    { type: "password", name: "password", message: "Password:" },
  ]);

  const res = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password }),
  });

  const data = await res.json();
  console.log(data);
}

async function deposit() {
  const users = await fetchUsers();
  if (!users.length) return console.log("No users found!");

  const { userId, amount } = await inquirer.prompt([
    {
      type: "list",
      name: "userId",
      message: "Select customer:",
      choices: users.map(u => ({ name: u.name, value: u._id })),
    },
    { type: "number", name: "amount", message: "Amount to deposit:" },
  ]);

  const res = await fetch(`${API_URL}/deposit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, amount }),
  });
  const data = await res.json();
  console.log(data);
}

async function withdraw() {
  const users = await fetchUsers();
  if (!users.length) return console.log("No users found!");

  const { userId, amount } = await inquirer.prompt([
    {
      type: "list",
      name: "userId",
      message: "Select customer:",
      choices: users.map(u => ({ name: u.name, value: u._id })),
    },
    { type: "number", name: "amount", message: "Amount to withdraw:" },
  ]);

  const res = await fetch(`${API_URL}/withdraw`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, amount }),
  });
  const data = await res.json();
  console.log(data);
}

async function transfer() {
  const users = await fetchUsers();
  if (users.length < 2) return console.log("At least 2 users needed!");

  const { fromId, toId, amount } = await inquirer.prompt([
    {
      type: "list",
      name: "fromId",
      message: "Select sender:",
      choices: users.map(u => ({ name: u.name, value: u._id })),
    },
    {
      type: "list",
      name: "toId",
      message: "Select receiver:",
      choices: users.map(u => ({ name: u.name, value: u._id })),
    },
    { type: "number", name: "amount", message: "Amount to transfer:" },
  ]);

  if (fromId === toId) return console.log("Sender and receiver cannot be the same!");

  const res = await fetch(`${API_URL}/transfer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fromId, toId, amount }),
  });

  const data = await res.json();
  console.log(data);
}

async function fetchUsers() {
  const res = await fetch(`${API_URL}/users`);
  const users = await res.json();
  return users;
}
async function showTransactions() {
  const res = await fetch(`${API_URL}/transactions`);
  const transactions = await res.json();
  console.table(transactions.map(t => ({
    Type: t.type,
    User: t.user,
    Details: t.details,
    Date: new Date(t.date).toLocaleString()
  })));
}


// ====== Run ======
mainMenu();
