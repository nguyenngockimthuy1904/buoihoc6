const form = document.getElementById("profileForm");

        // Hiển thị thông tin lên giao diện
        function showData() {
            document.getElementById("showName").textContent =
                localStorage.getItem("name") || "Chưa có dữ liệu";

            document.getElementById("showEmail").textContent =
                localStorage.getItem("email") || "";

            document.getElementById("showPhone").textContent =
                localStorage.getItem("phone") || "";

            document.getElementById("showAddress").textContent =
                localStorage.getItem("address") || "";

            const avatar = localStorage.getItem("avatar");
            document.getElementById("showAvatar").src =
                avatar || "https://via.placeholder.com/130";
        }

        // Xử lý khi submit form
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            // Lưu dữ liệu vào localStorage
            localStorage.setItem("name", document.getElementById("name").value);
            localStorage.setItem("email", document.getElementById("email").value);
            localStorage.setItem("phone", document.getElementById("phone").value);
            localStorage.setItem("address", document.getElementById("address").value);
            localStorage.setItem("avatar", document.getElementById("avatar").value);

            showData();
            alert("Đã lưu hồ sơ thành công!");
        });

        // Khi tải lại trang → tự động hiển thị dữ liệu
        window.onload = showData;