const fs = require('fs')

global.owner = "254799963583" //owner number
global.footer = "Powered by Teddy Tech Inc" //footer section
global.status = false //"self/public" section of the bot
global.prefa = ['','!','.','#','&']
global.owner = ['254799963583']
global.xprefix = '.'
global.gambar = "https://i.ibb.co/hxHJKd6f/8f812382e310.jpg"
global.OWNER_NAME = "TEDDY-XMD"
global.DEVELOPER = ["254799963583"]
global.BOT_NAME = "TEDDY-XMD-MINI"
global.bankowner = "TEDDY-XMD-MINI"
global.creatorName = "Teddy Tech Inc"
global.ownernumber = '254799963583'
global.location = "Kenya"
global.link = "https://whatsapp.com/channel/0029VbBXuGe4yltMLngL582d"
global.autobio = false
global.botName = "TEDDY-XMD-MINI"
global.poweredBy = "Powered by Teddy Tech Inc"
global.newsletterJid = "120363421104812135@newsletter"
global.newsletterUrl = "https://whatsapp.com/channel/0029VbBXuGe4yltMLngL582d"
global.version = "1.0.1"
global.botname = "TEDDY-XMD-MINI"
global.author = "Teddy Tech Inc"
global.themeemoji = "🥷"
global.wagc = 'https://chat.whatsapp.com/CLClgqJIC59GrcI4sRzLu8'
global.thumbnail = 'https://i.ibb.co/hxHJKd6f/8f812382e310.jpg'
global.richpp = ' '
global.packname = "TEDDY-XMD-MINI"
global.author = "Teddy Tech Inc"
global.creator = "254799963583@s.whatsapp.net"
global.ownername = 'Teddy Tech Inc'
global.onlyowner = `Only TEDDY-XMD dev can use this Command 🥶🥷`
global.database = `*To Exist In The Database Contact The Owner of this bot*`
global.mess = {
  wait: "*Configurating.......*",
  success: "*Successfully acknowledged ☑️*",
  on: "*Activated ✅*", 
  prem: "*Feature For Premium Users only*", 
  off: "*Deactivated 📛*",
  query: {
    text: "*Please, Provide A Text Query 📑*",
    link: "Please, provide a valid link 🔗*",
  },
  error: {
    fitur: "*Status 🌐: Feature Or Command error ❌*",
  },
  only: {
    group: "*Group only feature ❌*",
    private: "*Private chat feature only ❌*",
    owner: "*Owner feature only ❌*",
    admin: "*bot owner feature only ❌*",
    badmin: "*Seek admin privilege's to use this command ❌*",
    premium: "*Availabe for premium users only ❌*",
  }
}

global.hituet = 0
global.autoviewstatus = true
global.autoread = true
global.autobio = true
global.anti92 = false
global.autoswview = true

let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file)
  console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
