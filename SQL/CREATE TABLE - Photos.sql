USE blogdatabase;

CREATE TABLE photos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    caption VARCHAR(255),
    filePath VARCHAR(255) NOT NULL,
    userId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_photo_user
        FOREIGN KEY (userId) REFERENCES users(id)
        ON DELETE CASCADE
);