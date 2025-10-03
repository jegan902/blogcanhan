// Profile data for the blog author
export const profileData = {
  name: "Nguyễn Ngọc Hưng",
  title: "Sinh viên lập trình mạng",
  description: "Tôi là sinh viên đam mê lập trình với kinh nghiệm cơ bản về Java và JavaScript. Trang blog này là nơi tôi chia sẻ những kiến thức đã học được về lập trình mạng và phát triển ứng dụng.",
  skills: ["Java", "JavaScript", "Network Programming", "Web Development", "REST API"],
  social: {
    github: "Jegan902",
    email: "h.com.vha@gmail.com"
  },
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
};

// Blog posts data
export const blogPosts = [
  {
    id: 1,
    title: "Xây dựng REST API với JavaScript/Node.js",
    slug: "xay-dung-rest-api-voi-javascript-nodejs",
    category: "JavaScript",
    excerpt: "Học cách xây dựng một REST API đơn giản với Node.js và Express framework. Bài viết hướng dẫn từ cơ bản đến nâng cao.",
    content: `# Xây dựng REST API với JavaScript/Node.js

## Giới thiệu
REST API là một phần quan trọng trong phát triển ứng dụng web hiện đại. Trong bài viết này, chúng ta sẽ học cách tạo một REST API sử dụng Node.js và Express.

## Bước 1: Cài đặt môi trường
\`\`\`bash
npm init -y
npm install express
npm install nodemon --save-dev
\`\`\`

## Bước 2: Tạo server cơ bản
\`\`\`javascript
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Chào mừng đến với API!' });
});

app.listen(PORT, () => {
    console.log(\`Server đang chạy trên port \${PORT}\`);
});
\`\`\`

## Kết luận
Đây là cách cơ bản để tạo một REST API với Node.js. Trong các bài tiếp theo, chúng ta sẽ tìm hiểu thêm về xác thực và kết nối database.`,
    publishedAt: "2024-01-15",
    readingTime: 5,
    tags: ["Node.js", "Express", "REST API", "JavaScript"]
  },
  {
    id: 2,
    title: "Cơ bản về Socket Programming trong Java",
    slug: "co-ban-ve-socket-programming-trong-java",
    category: "Java",
    excerpt: "Tìm hiểu về Socket programming trong Java - một kỹ thuật quan trọng cho lập trình mạng và giao tiếp giữa các ứng dụng.",
    content: `# Socket Programming trong Java

## Khái niệm Socket
Socket là một điểm cuối (endpoint) cho giao tiếp hai chiều giữa hai chương trình chạy trên mạng.

## Tạo Server Socket
\`\`\`java
import java.io.*;
import java.net.*;

public class SimpleServer {
    public static void main(String[] args) {
        try {
            ServerSocket serverSocket = new ServerSocket(8080);
            System.out.println("Server đang lắng nghe trên port 8080");
            
            Socket clientSocket = serverSocket.accept();
            System.out.println("Client đã kết nối!");
            
            // Xử lý dữ liệu từ client
            BufferedReader in = new BufferedReader(
                new InputStreamReader(clientSocket.getInputStream())
            );
            
            String inputLine = in.readLine();
            System.out.println("Nhận được: " + inputLine);
            
            clientSocket.close();
            serverSocket.close();
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
\`\`\`

## Kết luận
Socket programming là nền tảng của nhiều ứng dụng mạng. Hiểu rõ về Socket sẽ giúp bạn phát triển các ứng dụng mạng hiệu quả.`,
    publishedAt: "2024-01-12",
    readingTime: 8,
    tags: ["Java", "Socket", "Network Programming", "Server"]
  },
  {
    id: 3,
    title: "Kết nối Database với JDBC trong Java",
    slug: "ket-noi-database-voi-jdbc-trong-java",
    category: "Java",
    excerpt: "Hướng dẫn chi tiết cách sử dụng JDBC để kết nối và thao tác với cơ sở dữ liệu MySQL trong Java.",
    content: `# JDBC - Java Database Connectivity

## Giới thiệu JDBC
JDBC là API chuẩn của Java để kết nối và thao tác với cơ sở dữ liệu.

## Cài đặt MySQL Connector
\`\`\`xml
<dependency>
    <groupId>mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>
\`\`\`

## Kết nối Database
\`\`\`java
import java.sql.*;

public class DatabaseConnection {
    private static final String URL = "jdbc:mysql://localhost:3306/mydb";
    private static final String USERNAME = "root";
    private static final String PASSWORD = "password";
    
    public static Connection getConnection() {
        try {
            return DriverManager.getConnection(URL, USERNAME, PASSWORD);
        } catch (SQLException e) {
            e.printStackTrace();
            return null;
        }
    }
    
    public static void main(String[] args) {
        Connection conn = getConnection();
        if (conn != null) {
            System.out.println("Kết nối database thành công!");
            try {
                conn.close();
            } catch (SQLException e) {
                e.printStackTrace();
            }
        }
    }
}
\`\`\`

## Thực hiện truy vấn
\`\`\`java
public void selectData() {
    String sql = "SELECT * FROM users";
    
    try (Connection conn = getConnection();
         Statement stmt = conn.createStatement();
         ResultSet rs = stmt.executeQuery(sql)) {
         
        while (rs.next()) {
            System.out.println("ID: " + rs.getInt("id"));
            System.out.println("Name: " + rs.getString("name"));
        }
    } catch (SQLException e) {
        e.printStackTrace();
    }
}
\`\`\``,
    publishedAt: "2024-01-10",
    readingTime: 10,
    tags: ["Java", "JDBC", "MySQL", "Database"]
  },
  {
    id: 4,
    title: "Async/Await trong JavaScript - Xử lý bất đồng bộ",
    slug: "async-await-trong-javascript-xu-ly-bat-dong-bo",
    category: "JavaScript",
    excerpt: "Tìm hiểu về Async/Await - cách hiện đại và dễ hiểu để xử lý các thao tác bất đồng bộ trong JavaScript.",
    content: `# Async/Await trong JavaScript

## Promise vs Async/Await
Trước khi có async/await, chúng ta sử dụng Promise để xử lý bất đồng bộ:

\`\`\`javascript
// Sử dụng Promise
function fetchData() {
    return fetch('https://api.example.com/data')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            return data;
        })
        .catch(error => {
            console.error('Lỗi:', error);
        });
}
\`\`\`

## Cú pháp Async/Await
\`\`\`javascript
// Sử dụng async/await
async function fetchData() {
    try {
        const response = await fetch('https://api.example.com/data');
        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.error('Lỗi:', error);
    }
}
\`\`\`

## Xử lý nhiều Promise đồng thời
\`\`\`javascript
async function fetchMultipleData() {
    try {
        const [users, posts, comments] = await Promise.all([
            fetch('/api/users').then(res => res.json()),
            fetch('/api/posts').then(res => res.json()),
            fetch('/api/comments').then(res => res.json())
        ]);
        
        return { users, posts, comments };
    } catch (error) {
        console.error('Lỗi khi tải dữ liệu:', error);
    }
}
\`\`\`

## Kết luận
Async/await làm cho code bất đồng bộ trở nên dễ đọc và dễ debug hơn, giống như code đồng bộ thông thường.`,
    publishedAt: "2024-01-08",
    readingTime: 6,
    tags: ["JavaScript", "Async/Await", "Promise", "ES6"]
  },
  {
    id: 5,
    title: "DOM Manipulation với JavaScript",
    slug: "dom-manipulation-voi-javascript",
    category: "JavaScript",
    excerpt: "Học cách thao tác với DOM (Document Object Model) sử dụng JavaScript vanilla để tạo ra các tương tác động trên trang web.",
    content: `# DOM Manipulation với JavaScript

## DOM là gì?
DOM (Document Object Model) là cách mà trình duyệt biểu diễn cấu trúc HTML dưới dạng cây các đối tượng.

## Selecting Elements
\`\`\`javascript
// Các cách chọn element
const elementById = document.getElementById('myId');
const elementsByClass = document.getElementsByClassName('myClass');
const elementsByTag = document.getElementsByTagName('div');
const querySelector = document.querySelector('.myClass');
const querySelectorAll = document.querySelectorAll('.myClass');
\`\`\`

## Thay đổi Content
\`\`\`javascript
// Thay đổi text content
element.textContent = 'Nội dung mới';
element.innerHTML = '<strong>Nội dung HTML</strong>';

// Thay đổi attributes
element.setAttribute('class', 'newClass');
element.src = 'newImage.jpg';
element.style.color = 'red';
\`\`\`

## Tạo và thêm Element
\`\`\`javascript
// Tạo element mới
const newDiv = document.createElement('div');
newDiv.textContent = 'Div mới được tạo';
newDiv.className = 'new-div';

// Thêm vào DOM
document.body.appendChild(newDiv);

// Hoặc thêm vào element cụ thể
const container = document.getElementById('container');
container.appendChild(newDiv);
\`\`\`

## Event Handling
\`\`\`javascript
// Thêm event listener
button.addEventListener('click', function() {
    console.log('Button được click!');
});

// Event delegation
document.addEventListener('click', function(e) {
    if (e.target.matches('.button')) {
        console.log('Button được click!');
    }
});
\`\`\``,
    publishedAt: "2024-01-05",
    readingTime: 7,
    tags: ["JavaScript", "DOM", "Web Development", "Frontend"]
  }
];

// Categories data
export const categories = [
  { id: "all", name: "Tất cả", count: blogPosts.length },
  { id: "Java", name: "Java", count: blogPosts.filter(post => post.category === "Java").length },
  { id: "JavaScript", name: "JavaScript", count: blogPosts.filter(post => post.category === "JavaScript").length }
];

// Utility functions
export const getPostBySlug = (slug) => {
  return blogPosts.find(post => post.slug === slug);
};

export const getPostsByCategory = (category) => {
  if (category === "all") {
    return blogPosts;
  }
  return blogPosts.filter(post => post.category === category);
};

export const searchPosts = (query) => {
  const lowerQuery = query.toLowerCase();
  return blogPosts.filter(post => 
    post.title.toLowerCase().includes(lowerQuery) ||
    post.excerpt.toLowerCase().includes(lowerQuery) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};