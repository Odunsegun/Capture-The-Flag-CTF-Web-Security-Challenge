# Cache-Based CTF Challenge

**Write up by:** James Yang 100838500  
**Author of the challenge:** Odunaiya Israel 100825216

## 1. Log in as Admin(doesn’t have to be admin)

```
● The admin logs in using the known credentials:
    ○ Username: admin
    ○ Password: 12345  

● This triggers the JavaScript that stores a sensitive admin-only JSON file (/api/admin/secret-settings.json) in the browser's Cache Storage under the cache name admin-secret.
```
![Alt text](/images/1.png)

## 2. Log out

```
● The app visually simulates a logout using history.pushState without actually clearing the cache or session.  

● The admin appears logged out, but the browser has retained sensitive cached content.
```
![alt text](images/2.png)


## 3. Inspect the Cache

```
● The attacker inspects and sees a clue in the body

● A base 64 code. Decodes it and gets”FLAG{cache_sneak_cybershef_flag}”. 

● Now the attacker knows there’s a cache vulnerability and cyberchef as a clue to decode further

● The attacker tries to use the back button to see if it’s still available on the browser but nothing appears

● The attacker opens the browser DevTools and navigates to:
    ○ Application tab
    ○ Local Storage/Cache Storage → admin-secret

They discover the cached path: /api/admin/secret-settings.json
● XOR and a link
```
![alt text](images/3.png)

![alt text](images/4.png)

![alt text](images/5.png)

## 4. Manually Access the Cached File
```
The attacker manually visits the cached path in the browser by entering: http://localhost:9000/api/admin/secret-settings.json
● This loads a rendered page (not raw JSON) that reveals:
    ○ A secretEncodedBlob string
    ○ A decoding hint like: “Decode this using Base64 then XOR”
```
![alt text](images/6.png)



## 5. Extract and Decode the Blob

```
● The attacker copies the value of secretEncodedBlob, which is a Base64-encoded string of an XOR-obfuscated message.

● They paste it into a tool like CyberChef or use browser console code to decode it:
    ○ First decode the string from Base
    ○ Then XOR brute force (e.g., 37 )
    ○ Convert the XOR output to readable UTF-8 text
```
![alt text](images/7.png)

## 6. Reveal the Flag
```
The decoded result reveals: FLAG{cached_cache}
● hi, you have reached the end goal of the cache challenge
```

