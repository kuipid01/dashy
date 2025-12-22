


// const FB_APP_ID = "YOUR_APP_ID";
// const redirectUri = encodeURIComponent("https://yourdomain.com/auth/instagram/callback");

const scopes = [
  "instagram_basic",
  "instagram_content_publish",
  "pages_show_list",
  "pages_read_engagement",
].join(',');

// const loginUrl = `https://www.facebook.com/v21.0/dialog/oauth?client_id=${FB_APP_ID}&redirect_uri=${redirectUri}&scope=${scopes}&response_type=code`;

// window.location.href = loginUrl;



// IGAANSYlPzYqdBZAFQyUHVCYW9za1JEUU1PWThBRjZAtclNsN0lzRE1Rd3BMbDhqdUZANeGdfb1lmb2xjRG5SVU11RmxxMDN5Y2xPYmRiRVZAaV29IUi1HZAnJYT19NQlBvbGY2N2RSOVNXXzIzZAFBmOWRDQmZArQTNMaHZAUMDk1VEsxZAwZDZD


export const loginInstagram = () => {
  window.location.href =
    `https://api.instagram.com/oauth/authorize` +
    `?client_id=935007198864039` +
    `&redirect_uri=https://5b8de65003ff.ngrok-free.app/auth/instagram/callback` +
    `&scope=${scopes}` +
    `&response_type=code`;
};




