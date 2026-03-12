# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will each be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content per question.

---

## Question 1:

Why is it unsafe to make requests to a third-party API (like Giphy) directly from frontend JavaScript code? What specific risk does this create, and how can a malicious user exploit it?

**Your answer here**:
Making a request to a third-party API, such as Giphy, poses a security risk of having your **API key** exposed to the user. API keys, which are codes that identify a developer using API limited resources, are revealed when serving frontend code to a user. This means that users can access API keys, and malicious users can use your API key to steal resources. This matters because some APs will charge for each request that you make.

---

## Question 2:

What is the proxy server strategy? How does it help avoid exposing API Keys in client-side code while still providing access to APIs that require keys?

**Your answer here**:
The proxy server strategy involves utilizing **server-side/backend code** to prevent users from seeing any code we do not want them to see, such as API keys. We create a proxy server by having making the server act as a proxy between the user and the API server. A client is able to send a request to the server as usual. The server will then send that request _to_ the API server, along with the API key. The API server sends our server, the proxy, the response, and then we send the data to the client. By utilizing a proxy server strategy, we avoid the sharing of sensitive information to the client.

---

## Question 3:

What is an environment variable, and why do we store API keys in a .env file instead of directly in source code? What role does .gitignore play in this setup, and what could go wrong if the .env file were accidentally committed to GitHub?

**Your answer here**:
Whenever we publish our code to a public space like GitHub, even using the proxy server strategy, our source code, along with our API keys, are still visible to the public. An environment variable is a hidden variable stored in the host's machine, that allows developers to fully cloak information like API keys, accessible by developers in Node through the `process.env` object. `.gitignore` is where we are able to place our API key, since `.gitignore` allows for us to ignore a file, and not track any changes made to it, meaning that this file will not be included whenever we choose to commit or push code to a repository. Commiting a .env file to GitHub would as a result lead to exposing of sensitive code, such as if an API key was in that .env file.

---
