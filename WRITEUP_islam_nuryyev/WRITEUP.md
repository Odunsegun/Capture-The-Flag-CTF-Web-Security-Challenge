# Credit Card Finder CTF - Write Up

**Prepared by:** Islam Nuryyev - 100778667  
**Author of the Challenge:** Samiur Rahman  

---

In this document I will provide a step by step guide on how I solved the challenge.

1. When solving challenges, I usually start exploring a website for potential clues and possible forgotten endpoints.

I began by navigating to the homepage at http://localhost:9000 . It displays a list of credit cards, nothing useful for the attack on the frontend. From my experience most of the vulnerabilities are hidden in the source code and not in the frontend.

![Screenshot](/WRITEUP/1.png)

2. That’s why after that I opened the View Page Source option and found an internal comment revealing the /vault path comment, forgotten by a developer to remove this comment before moving code into production.

![Screenshot](/WRITEUP/2.png)

3. Navigated to the http://localhost:9000/vault, but it did not give any results.

![Screenshot](/WRITEUP/3.png)

4. Visited the login page http://localhost:9000/login.html as login pages usually contain security misconfigurations or broken authentication logic. So, I found a hint: There is a secret hidden here.

![Screenshot](/WRITEUP/4.png)

5. I inspected the element and found that there is another hint commented out:

![Screenshot](/WRITEUP/5.png)

This is the second hint I am seeing about the vault so that means I should definitely investigate this further.


6. So then I started trying to access the /vault endpoint again and found this: http://localhost:9000/vault.html

![Screenshot](/WRITEUP/6.png)

This page did not require authentication but leaked internal development information: /vault/users.json

I also inspected this page and found another unsecure comment warning about exposing vault/users.json as well as the /debug/devlog.js static file

![Screenshot](/WRITEUP/7.png)

At this point I was in an unintentionally exposed QA environment.

7. I explored static files that I found in the previous steps as they could potentially leak tokens, API keys or header hints. 

Navigated to: http://localhost:9000/vault/users.json and http://localhost:9000/debug/devlog.js

![Screenshot](/WRITEUP/8.png)

The users list revealed a list of tokens, like this one: ava-vip-777

![Screenshot](/WRITEUP/9.png)


And this the js file I noticed that API expects a special header: X-Auth: internal-verified probably as a way to authenticate access to vault.

8. At this point I discovered enough vulnerabilities so I can create a POST request using Burp Suite using the information collected. 

I have extensive web development experience and from my experience it is common for APIs endpoint that process secret tokens or codes to be named like redeem-vault, access-vault etc. So I created a POST request on the /redeem-vault endpoint.

Included the X-auth header as well as one of the user’s tokens.

![Screenshot](/WRITEUP/10.png)

![Screenshot](/WRITEUP/11.png)


The flag CTF{vault_access_granted} was returned. Additionally, I found a hint about the /posts.html as well as a hint about enabling debug mode.


9. Navitated to http://localhost:9000/posts.html?debug=true 

![Screenshot](/WRITEUP/12.png)

After investigating the page I found a checkmark called “Show Deleted Posts”. 

![Screenshot](/WRITEUP/13.png)

Enabling it the page revealed a test post leaking the credit card number.

![Screenshot](/WRITEUP/14.png)


10. I entered the credit card number in the verify card field, which revealed the final flag!

![Screenshot](/WRITEUP/15.png)


