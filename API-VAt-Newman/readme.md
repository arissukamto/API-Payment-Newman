npm install -g newman

```sh
npm install -g newman-reporter-html
```

```sh
npm install -g newman-reporter-htmlextra
```

To run the postman collection with Newman, use this

#### 

newman run "Faspay.postman_collection.json" -e "FASPAY.postman_environment.json" --folder "Success payment" -r htmlextra --reporter-htmlextra-export customReport.html --reporter-htmlextra-darkTheme --insecure

#### 

```sh

```

simply run this

node faspay.js