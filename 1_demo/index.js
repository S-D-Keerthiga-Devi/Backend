require('dotenv').config()
const express = require('express')
// import express from "express"
const app = express()
const port = 4000

const githubData = {
  "login": "S-D-Keerthiga-Devi",
  "id": 132081378,
  "node_id": "U_kgDOB99m4g",
  "avatar_url": "https://avatars.githubusercontent.com/u/132081378?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/S-D-Keerthiga-Devi",
  "html_url": "https://github.com/S-D-Keerthiga-Devi",
  "followers_url": "https://api.github.com/users/S-D-Keerthiga-Devi/followers",
  "following_url": "https://api.github.com/users/S-D-Keerthiga-Devi/following{/other_user}",
  "gists_url": "https://api.github.com/users/S-D-Keerthiga-Devi/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/S-D-Keerthiga-Devi/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/S-D-Keerthiga-Devi/subscriptions",
  "organizations_url": "https://api.github.com/users/S-D-Keerthiga-Devi/orgs",
  "repos_url": "https://api.github.com/users/S-D-Keerthiga-Devi/repos",
  "events_url": "https://api.github.com/users/S-D-Keerthiga-Devi/events{/privacy}",
  "received_events_url": "https://api.github.com/users/S-D-Keerthiga-Devi/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "S D Keerthiga Devi",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 36,
  "public_gists": 0,
  "followers": 2,
  "following": 2,
  "created_at": "2023-04-28T14:57:53Z",
  "updated_at": "2025-07-29T18:10:21Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('twitter url')
})

app.get('/login', (req, res) => {
    res.send('<h1> Please login at chai aur code </h1>')
})

app.get('/youtube', (req, res) => {
    res.send("<h2> Chai aur Code </h2>")
})

app.get('/github', (req, res) => {
  res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
