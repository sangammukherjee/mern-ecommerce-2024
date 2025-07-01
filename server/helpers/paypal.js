const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox",
  client_id: "AZT6-WnwdMVavQLU6B-NftzxZCJLsJUJz3vLiSVetRfnd4QImS-JkQHx0CHuYPqVbmFnBUJU7KJS3Yuh",
  client_secret: "EGUUYy_h74WGPGuOlYu2a6bOZwaW9shUJ7zMlirGZ_uwbl_ijS-XeZf5jxwdYPEo50maSOVEucFZMTvL",
});

module.exports = paypal;
