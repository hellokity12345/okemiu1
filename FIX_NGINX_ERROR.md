# Fix lỗi Nginx: server_names_hash_bucket_size

## Lỗi:
```
nginx: [emerg] could not build server_names_hash, you should increase server_names_hash_bucket_size: 64
```

## Cách fix:

### Bước 1: Mở file nginx.conf chính
```bash
sudo nano /etc/nginx/nginx.conf
```

### Bước 2: Tìm block `http {` và thêm dòng này vào đầu block
```nginx
http {
    server_names_hash_bucket_size 128;  # Thêm dòng này
    
    # ... các config khác
}
```

### Bước 3: Nếu vẫn lỗi, tăng lên 256
```nginx
http {
    server_names_hash_bucket_size 256;  # Tăng lên 256
    
    # ... các config khác
}
```

### Bước 4: Test và reload
```bash
sudo nginx -t
sudo systemctl reload nginx
```

## Hoặc dùng lệnh nhanh:
```bash
# Backup file cũ
sudo cp /etc/nginx/nginx.conf /etc/nginx/nginx.conf.backup

# Thêm dòng vào đầu block http
sudo sed -i '/^http {/a\    server_names_hash_bucket_size 128;' /etc/nginx/nginx.conf

# Test
sudo nginx -t

# Nếu OK thì reload
sudo systemctl reload nginx
```

## Giải thích:
- Lỗi này xảy ra khi có quá nhiều server_name hoặc server_name quá dài
- `server_names_hash_bucket_size` mặc định là 64, cần tăng lên 128 hoặc 256
- Sau khi fix, nginx sẽ có thể xử lý được nhiều domain/server_name hơn

