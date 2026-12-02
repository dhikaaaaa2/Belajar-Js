(function(){
    console.log("ini iife panggil")
})();

const apsStore = (function(){
    const api = '12345'
    const apiurl = 'https://api.dhika.com'

    return {
        getApi: function(){
            return api
        },
        getApiurl: function(){
            return apiurl
        }
    }
})()
console.log(apsStore.getApi())