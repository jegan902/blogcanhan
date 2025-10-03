import asyncio
from sqlalchemy.ext.asyncio import AsyncSession
from database import async_session, init_db
from models import User, Category, Tag, BlogPost, blog_post_tags
from auth import get_password_hash
import uuid
from datetime import datetime

async def seed_data():
    await init_db()
    
    async with async_session() as db:
        # Create admin user
        admin_user = User(
            id=str(uuid.uuid4()),
            username="admin",
            email="admin@blog.com",
            hashed_password=get_password_hash("admin123"),
            full_name="Nguyễn Ngọc Hưng",
            bio="Tôi là sinh viên đam mê lập trình với kinh nghiệm cơ bản về Java và JavaScript. Trang blog này là nơi tôi chia sẻ những kiến thức đã học được về lập trình mạng và phát triển ứng dụng.",
            github="Jegan902",
            avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
            is_admin=True
        )
        db.add(admin_user)
        await db.flush()
        
        # Create categories
        java_category = Category(
            id=str(uuid.uuid4()),
            name="Java",
            slug="java",
            description="Bài viết về lập trình Java"
        )
        js_category = Category(
            id=str(uuid.uuid4()),
            name="JavaScript",
            slug="javascript", 
            description="Bài viết về lập trình JavaScript"
        )
        
        db.add(java_category)
        db.add(js_category)
        await db.flush()
        
        # Create tags
        tags_data = [
            {"name": "Java", "slug": "java"},
            {"name": "JavaScript", "slug": "javascript"},
            {"name": "Node.js", "slug": "nodejs"},
            {"name": "Express", "slug": "express"},
            {"name": "REST API", "slug": "rest-api"},
            {"name": "Socket", "slug": "socket"},
            {"name": "Network Programming", "slug": "network-programming"},
            {"name": "JDBC", "slug": "jdbc"},
            {"name": "MySQL", "slug": "mysql"},
            {"name": "Database", "slug": "database"},
            {"name": "Async/Await", "slug": "async-await"},
            {"name": "Promise", "slug": "promise"},
            {"name": "ES6", "slug": "es6"},
            {"name": "DOM", "slug": "dom"},
            {"name": "Web Development", "slug": "web-development"},
            {"name": "Frontend", "slug": "frontend"},
            {"name": "Server", "slug": "server"}
        ]
        
        tag_objects = {}
        for tag_data in tags_data:
            tag = Tag(
                id=str(uuid.uuid4()),
                name=tag_data["name"],
                slug=tag_data["slug"]
            )
            db.add(tag)
            tag_objects[tag_data["name"]] = tag
        
        await db.flush()
        
        # Create blog posts
        posts_data = [
            {
                "title": "Xây dựng REST API với JavaScript/Node.js",
                "slug": "xay-dung-rest-api-voi-javascript-nodejs",
                "category": js_category,
                "excerpt": "Học cách xây dựng một REST API đơn giản với Node.js và Express framework. Bài viết hướng dẫn từ cơ bản đến nâng cao.",
                "content": """# Xây dựng REST API với JavaScript/Node.js

## Giới thiệu
REST API là một phần quan trọng trong phát triển ứng dụng web hiện đại. Trong bài viết này, chúng ta sẽ học cách tạo một REST API sử dụng Node.js và Express.

## Bước 1: Cài đặt môi trường
```bash
npm init -y
npm install express
npm install nodemon --save-dev
```

## Bước 2: Tạo server cơ bản
```javascript
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Chào mừng đến với API!' });
});

app.listen(PORT, () => {
    console.log(`Server đang chạy trên port ${PORT}`);
});
```

## Kết luận
Đây là cách cơ bản để tạo một REST API với Node.js. Trong các bài tiếp theo, chúng ta sẽ tìm hiểu thêm về xác thực và kết nối database.""",
                "tags": ["Node.js", "Express", "REST API", "JavaScript"],
                "reading_time": 5
            },
            {
                "title": "Cơ bản về Socket Programming trong Java",
                "slug": "co-ban-ve-socket-programming-trong-java",
                "category": java_category,
                "excerpt": "Tìm hiểu về Socket programming trong Java - một kỹ thuật quan trọng cho lập trình mạng và giao tiếp giữa các ứng dụng.",
                "content": """# Socket Programming trong Java

## Khái niệm Socket
Socket là một điểm cuối (endpoint) cho giao tiếp hai chiều giữa hai chương trình chạy trên mạng.

## Tạo Server Socket
```java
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
```

## Kết luận
Socket programming là nền tảng của nhiều ứng dụng mạng. Hiểu rõ về Socket sẽ giúp bạn phát triển các ứng dụng mạng hiệu quả.""",
                "tags": ["Java", "Socket", "Network Programming", "Server"],
                "reading_time": 8
            },
            {
                "title": "Kết nối Database với JDBC trong Java",
                "slug": "ket-noi-database-voi-jdbc-trong-java",
                "category": java_category,
                "excerpt": "Hướng dẫn chi tiết cách sử dụng JDBC để kết nối và thao tác với cơ sở dữ liệu MySQL trong Java.",
                "content": """# JDBC - Java Database Connectivity

## Giới thiệu JDBC
JDBC là API chuẩn của Java để kết nối và thao tác với cơ sở dữ liệu.

## Cài đặt MySQL Connector
```xml
<dependency>
    <groupId>mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>
```

## Kết nối Database
```java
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
```

## Thực hiện truy vấn
```java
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
```""",
                "tags": ["Java", "JDBC", "MySQL", "Database"],
                "reading_time": 10
            },
            {
                "title": "Async/Await trong JavaScript - Xử lý bất đồng bộ",
                "slug": "async-await-trong-javascript-xu-ly-bat-dong-bo",
                "category": js_category,
                "excerpt": "Tìm hiểu về Async/Await - cách hiện đại và dễ hiểu để xử lý các thao tác bất đồng bộ trong JavaScript.",
                "content": """# Async/Await trong JavaScript

## Promise vs Async/Await
Trước khi có async/await, chúng ta sử dụng Promise để xử lý bất đồng bộ:

```javascript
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
```

## Cú pháp Async/Await
```javascript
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
```

## Xử lý nhiều Promise đồng thời
```javascript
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
```

## Kết luận
Async/await làm cho code bất đồng bộ trở nên dễ đọc và dễ debug hơn, giống như code đồng bộ thông thường.""",
                "tags": ["JavaScript", "Async/Await", "Promise", "ES6"],
                "reading_time": 6
            },
            {
                "title": "DOM Manipulation với JavaScript",
                "slug": "dom-manipulation-voi-javascript",
                "category": js_category,
                "excerpt": "Học cách thao tác với DOM (Document Object Model) sử dụng JavaScript vanilla để tạo ra các tương tác động trên trang web.",
                "content": """# DOM Manipulation với JavaScript

## DOM là gì?
DOM (Document Object Model) là cách mà trình duyệt biểu diễn cấu trúc HTML dưới dạng cây các đối tượng.

## Selecting Elements
```javascript
// Các cách chọn element
const elementById = document.getElementById('myId');
const elementsByClass = document.getElementsByClassName('myClass');
const elementsByTag = document.getElementsByTagName('div');
const querySelector = document.querySelector('.myClass');
const querySelectorAll = document.querySelectorAll('.myClass');
```

## Thay đổi Content
```javascript
// Thay đổi text content
element.textContent = 'Nội dung mới';
element.innerHTML = '<strong>Nội dung HTML</strong>';

// Thay đổi attributes
element.setAttribute('class', 'newClass');
element.src = 'newImage.jpg';
element.style.color = 'red';
```

## Tạo và thêm Element
```javascript
// Tạo element mới
const newDiv = document.createElement('div');
newDiv.textContent = 'Div mới được tạo';
newDiv.className = 'new-div';

// Thêm vào DOM
document.body.appendChild(newDiv);

// Hoặc thêm vào element cụ thể
const container = document.getElementById('container');
container.appendChild(newDiv);
```

## Event Handling
```javascript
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
```""",
                "tags": ["JavaScript", "DOM", "Web Development", "Frontend"],
                "reading_time": 7
            }
        ]
        
        for post_data in posts_data:
            blog_post = BlogPost(
                id=str(uuid.uuid4()),
                title=post_data["title"],
                slug=post_data["slug"],
                excerpt=post_data["excerpt"],
                content=post_data["content"],
                author_id=admin_user.id,
                category_id=post_data["category"].id,
                is_published=True,
                reading_time=post_data["reading_time"],
                published_at=datetime.utcnow()
            )
            
            db.add(blog_post)
            await db.flush()
            
            # Add tags to the post
            for tag_name in post_data["tags"]:
                if tag_name in tag_objects:
                    # Direct relationship assignment (SQLAlchemy will handle the association table)
                    blog_post.tags.append(tag_objects[tag_name])
        
        await db.commit()
        print("Sample data created successfully!")

if __name__ == "__main__":
    asyncio.run(seed_data())