const express = require('express')
const chalk = require('chalk')
const debug = require('debug')('app')
const morgan = require('morgan')
const path = require('path')
const bodyParser = require('body-parser')
const passport = require('passport')
const cookieParser = require('cookie-parser')
const session = require('express-session')
const mongoose = require('mongoose')

const app = express()
const port = process.env.PORT || 3000;

const db = mongoose.connect('mongodb://localhost/monsterAPI')
const Monster = require('./models/monsterModel')
const monsterRouter = express.Router()

app.use(morgan('tiny'))
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: false}))
app.use(cookieParser())


app.set('json spaces', 2)

monsterRouter.route('/monsters')
    .get((req, res) => {
        if(req.query) {
            query = req.query
        }
        Monster.find((err, monsters) => {
            if(err) {
                return res.send(err)
            }
            return res.send(monsters)
        })
    })
monsterRouter.route('/monsters/:monsterId')
    .get((req, res) => {
        Monster.findById(req.params.monsterId, (err, monster) => {
            if(err) {
               return res.send(err)
            }
            return res.json(monster)
        })
    })

app.use('/api', monsterRouter)

app.get('/', (req, res) => {
    res.send('monster API going hard')
})

app.listen(port, () => {
    debug(`listening on port ${chalk.green(port)}`)
})


///table for users with username ID, password, timestamp
//table for monsters they've created using ID to connect 
//

const beetle = {
    "damageValueService":{},
    "moves":["Fly"]
    ,"monsterTags":
        [{"description":"Cautious"
        ,"modifier": {
            "operation":"text",
            "value":"It prizes survival over aggression."
        }
    }],
    "weaponTags":[],
    "name":"Beetle",
    "description":"A beetle is a bug what does what it wants.",
    "instinct":"To crawl around",
    "groupSize":{
        "key":"large_groups",
        "description":
        "Large Groups",
        "tags":[]
    },
    "size": {
        "key":"tiny",
        "description":"Tiny", 
        "tags":[]
    },
    "defenses": {
        "key":"cloth_flesh",
        "description":"Cloth or Flesh",
        "tags":[]
    },
    "attackName":"Pinch",
    "specialQuality":"Gross"
}