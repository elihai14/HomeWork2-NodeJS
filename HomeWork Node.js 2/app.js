const http = require('http');
const { readFileSync } = require('fs');

// get all files
const homePage = readFileSync('./templates/page.html');
const aboutPage = readFileSync('./templates/aboutUs.html')
const contactPage = readFileSync('./templates/contactUs.html')

const homeStyles = readFileSync('./templates/style.css');
const Image = readFileSync('./templates/jsPic.jpg');


const server = http.createServer((req, res) => {
  // console.log(req.method)
  const url = req.url;
  console.log(url);
  // home page
  if (url === '/' || url === '/home') {
    res.writeHead(200, { 'content-type': 'text/html' });
    res.write(homePage);
    res.end();
  }
  // about page
  else if (url === '/about') {
    res.writeHead(200, { 'content-type': 'text/html' });
    res.write(aboutPage);
    res.end();
  }
  // contact page
  else if (url === '/contact') {
    res.writeHead(200, { 'content-type': 'text/html' });
    res.write(contactPage);
    res.end();
  }
    // styles
  else if (url === '/style.css') {
    res.writeHead(200, { 'content-type': 'text/css' });
    res.write(homeStyles);
    res.end();
  }
  // image/logo
  else if (url === '/jsPic.jpg') {
    res.writeHead(200, { 'content-type': 'image/jpg' });
    res.write(Image);
    res.end();
  }
  // 404
  else {
    res.writeHead(404, { 'content-type': 'text/html' });
    res.write('<h1>page not found</h1>');
    res.end();
  }
});

server.listen(3001);

