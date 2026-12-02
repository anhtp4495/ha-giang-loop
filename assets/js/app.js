
        // Dữ liệu Lịch trình Ngày 1 chuẩn từ yêu cầu
        const day1Data = [
            { time: "07:30", type: "🚗 Khởi hành", title: "Khởi hành chuyến đi", location: "TP. Hà Giang", isHighlight: false, icon: "fa-car" },
            { time: "07:30 - 07:45", type: "📸 Check-in", title: "Hà Giang cột mốc số 0", location: "TP. Hà Giang", isHighlight: true, icon: "fa-camera", imageUrl: "assets/images/cot_moc_so_0.webp" },
            { time: "09:15 - 09:30", type: "📸 Check-in", title: "Cổng Trời Quản Bạ", location: "Cổng Trời Quản Bạ", isHighlight: false, icon: "fa-mountain-sun", note: "Điểm ngắm nhìn toàn cảnh thung lũng Quản Bạ tuyệt đẹp từ trên cao.", imageUrl: "assets/images/cong_troi_quan_ba.png" },
            { time: "09:45 - 10:00", type: "📸 Check-in", title: "Núi đôi Cô Tiên", location: "Núi đôi Cô Tiên", isHighlight: false, icon: "fa-camera", imageUrl: "assets/images/nui_doi_co_tien.jpeg" },
            { time: "10:30 - 10:50", type: "📸 Check-in", title: "Cây Cô Đơn Cán Tỷ", location: "Cây Cô Đơn Cán Tỷ", isHighlight: true, icon: "fa-tree", note: "Cây nghiến cổ thụ mọc đơn độc bên vách đá hoành tráng.", imageUrl: "assets/images/cay_co_don_can_ty.jpg" },
            { time: "11:45 - 12:00", type: "📸 Check-in", title: "Cánh đồng hoa tam giác mạch", location: "Yên Minh", isHighlight: false, icon: "fa-spa", imageUrl: "https://i1-dulich.vnecdn.net/2023/08/15/cat-3899-1692118618.jpg?w=0&h=0&q=100&dpr=1&fit=crop&s=K3uGd3b6fTbtOnal3kLlNQ" },
            { time: "12:00 - 13:00", type: "🍜 Ăn trưa + nghỉ ngơi", title: "Nghỉ ngơi và ăn trưa", location: "Thị trấn Yên Minh", isHighlight: false, icon: "fa-utensils" },
            { time: "13:30 - 13:45", type: "📸 Check-in", title: "Dốc Thẩm Mã", location: "Dốc Thẩm Mã", isHighlight: true, icon: "fa-dharmachakra", note: "Con dốc 9 tầng khúc khuỷu huyền thoại nổi tiếng nhất Hà Giang.", imageUrl: "assets/images/ngay_04_12_2026.jpg" },
            { time: "14:00 - 14:15", type: "📸 Check-in", title: "View Thuỵ Sĩ Hà Giang", location: "Dốc Chín Khoanh", isHighlight: false, icon: "fa-hill-rockslide", note: "Góc ngắm cảnh thung lũng đẹp mơ màng như khung cảnh Thụy Sĩ.", imageUrl: "assets/images/doc_9_khoanh.jpg" },
            { time: "14:30 - 15:00", type: "🏛️ Tham quan", title: "Phim trường 'Chuyện của Pao'", location: "Làng Sủng Là", isHighlight: false, icon: "fa-house-chimney", imageUrl: "assets/images/phim_truong_chuyen_cua_Pao.png" },
            { time: "15:45 - 16:15", type: "🌄 Ngắm cảnh và cafe", title: "Làng Gỗ Cổ Lao Xá", location: "Làng Gỗ Cổ Lao Xá", isHighlight: true, icon: "fa-mug-hot", note: "Thưởng thức cafe không gian yên bình trong ngôi làng cổ người H'Mông.", imageUrl: "assets/images/ban_lao_xa.jpg" },
            { time: "16:15 - 16:30", type: "📸 Check-in", title: "Cây cô cô", location: "Lao Xá", isHighlight: false, icon: "fa-tree", imageUrl: "assets/images/cay_co_co_lao_sa.png" },
            { time: "17:30 - 18:00", type: "📸 Check-in", title: "Cao nguyên đá Đồng Văn", location: "Cao nguyên đá Đồng Văn", isHighlight: false, icon: "fa-cloud-sun", imageUrl: "https://baohagiang.vn/file/4028eaa4679b32c401679c0c74382a7e/4028eaa57cfdf90f017cfeb6ffe1248e/082022/dsc02233_20220815150644.jpg" },
            { time: "18:00 - 19:00", type: "🏠 Nhận phòng + nghỉ ngơi", title: "Check-in Homestay", location: "Maison de Hill Home", isHighlight: false, icon: "fa-bed", note: "Nghỉ ngơi và hồi phục sức khỏe sau ngày dài di chuyển.", imageUrl: "assets/images/Maison_de_Hill_Home.jpg" },
            { time: "19:00 - 20:30", type: "🍲 Ăn tối", title: "Thưởng thức lẩu gà đen", location: "GIÀNG QUÁN", isHighlight: false, icon: "fa-bowl-food", imageUrl: "assets/images/lau_ga_den_tay_bac.jpg" },
            { time: "20:30 - 22:00", type: "📸 Check-in", title: "Tham quan Phố cổ Đồng Văn", location: "Phố cổ Đồng Văn", isHighlight: true, icon: "fa-store", imageUrl: "https://i1-dulich.vnecdn.net/2023/08/15/phoco3-4531-1692085762.jpg?w=0&h=0&q=100&dpr=1&fit=crop&s=aG2hdUX-tZ6fNqHOJ5Sr5g" },
            { time: "22:00", type: "😴 Kết thúc ngày", title: "Nghỉ đêm", location: "Maison de Hill Home", isHighlight: false, icon: "fa-moon" }
        ];

        // Dữ liệu mẫu mở rộng cho Ngày 2, 3, 4
		const day2Data = [
			{ time: "06:30 - 07:00", type: "🍜 Ăn sáng", title: "Ăn sáng tại Maison de Hill Home", location: "Maison de Hill Home", isHighlight: false, icon: "fa-utensils", imageUrl: "assets/images/Maison_de_Hill_Home.jpg" },
			{ time: "07:00", type: "🚗 Khởi hành", title: "Khởi hành từ Đồng Văn", location: "Đồng Văn", isHighlight: false, icon: "fa-motorcycle" },
			{ time: "08:00 - 08:30", type: "📸 Check-in", title: "Cột cờ Lũng Cú", location: "Lũng Cú, Đồng Văn", isHighlight: true, icon: "fa-flag", imageUrl: "assets/images/ngay_05_12_2026.jpeg" },
			{ time: "08:45 - 09:15", type: "📸 Check-in", title: "Điểm cực bắc Việt Nam", location: "Điểm cực bắc Việt Nam", isHighlight: true, icon: "fa-compass", imageUrl: "assets/images/diem_cuc_bac.jpg" },
			{ time: "09:15 - 09:45", type: "📸 Check-in", title: "Lô Lô Chải", location: "Lô Lô Chải", isHighlight: false, icon: "fa-route", imageUrl: "assets/images/lo_lo_chai.jpg" },
			{ time: "09:45 - 10:45", type: "📸 Check-in", title: "Tả Gia Khâu", location: "Tả Gia Khâu", isHighlight: false, icon: "fa-camera", imageUrl: "assets/images/ta_gia_khau.jpg" },
			{ time: "11:15 - 11:30", type: "📸 Check-in", title: "Chạm Lũng Cú", location: "Chạm Lũng Cú", isHighlight: false, icon: "fa-camera", imageUrl: "assets/images/cham_lung_cu.jpg" },
			{ time: "11:45 - 12:00", type: "🌄 Ngắm cảnh", title: "Điểm ngắm toàn cảnh Khia Lía", location: "Khia Lía", isHighlight: false, icon: "fa-mountain", imageUrl: "assets/images/khe_lia.webp"  },
			{ time: "12:15 - 12:30", type: "🏠 Trả phòng", title: "Trả phòng Maison de Hill Home", location: "Maison de Hill Home", isHighlight: false, icon: "fa-bed" },
			{ time: "12:30 - 14:30", type: "🍱 Ăn trưa", title: "Ăn trưa và nghỉ ngơi tại Đồng Văn", location: "Đồng Văn", isHighlight: false, icon: "fa-utensils" },
			{ time: "15:30 - 16:00", type: "📸 Check-in", title: "Mỏm đá rồng A Páo", location: "Mỏm đá rồng A Páo", isHighlight: false, icon: "fa-camera", imageUrl: "assets/images/mon_da_rong_a_Pao.png" },
			{ time: "16:10 - 16:30", type: "📸 Check-in", title: "Đài tưởng niệm Con đường Hạnh Phúc Trạm Thông tin Mèo Vạc", location: "Mã Pì Lèng, Mèo Vạc", isHighlight: true, icon: "fa-monument" },
			{ time: "16:30 - 16:45", type: "🚗 Di chuyển", title: "Di chuyển → Mã Pì Lèng Panorama Cafe", location: "Mã Pì Lèng Panorama Cafe", isHighlight: false, icon: "fa-route", imageUrl: "assets/images/ngay_06_12_2026.png" },
			{ time: "16:45 - 17:30", type: "🌄 Ngắm cảnh", title: "Ma Pi Leng Panorama Hotel", location: "Đèo Mã Pì Lèng", isHighlight: true, icon: "fa-mountain-sun", imageUrl: "https://i1-dulich.vnecdn.net/2023/08/15/DV2-9165-1692085761.jpg?w=0&h=0&q=100&dpr=1&fit=crop&s=hBR7NUBxj_oEgCKtGMeQ8Q" },
			{ time: "17:30 - 17:45", type: "📸 Check-in", title: "Mỏm Đá Ảo Mộng", location: "Mỏm Đá Ảo Mộng", isHighlight: false, icon: "fa-route" },
			{ time: "17:30 - 19:00", type: "🚗 Di chuyển", title: "Di chuyển → Mèo Vạc", location: "Mã Pì Lèng → Mèo Vạc", isHighlight: false, icon: "fa-route" },
			{ time: "19:00 - 20:00", type: "🏠 Nhận phòng", title: "Nhận phòng Lo Lo Guesthouse", location: "Lo Lo Guesthouse, Mèo Vạc", isHighlight: false, icon: "fa-bed" },
			{ time: "20:00 - 21:00", type: "🍲 Ăn tối", title: "Ăn tối tại Mèo Vạc", location: "Mèo Vạc", isHighlight: false, icon: "fa-utensils" },
			{ time: "21:00 - 22:00", type: "🏛️ Tham quan", title: "Tham quan Chợ đêm Mèo Vạc", location: "Chợ đêm Mèo Vạc", isHighlight: false, icon: "fa-store" },
			{ time: "22:00", type: "🌙 Kết thúc ngày", title: "Kết thúc ngày — Ngủ tại Mèo Vạc", location: "Lo Lo Guesthouse, Mèo Vạc", isHighlight: false, icon: "fa-moon" }
		];

		const day3Data = [
			{ time: "07:00", type: "🚗 Khởi hành", title: "Khởi hành từ Mèo Vạc", location: "Mèo Vạc", isHighlight: false, icon: "fa-motorcycle" },
			{ time: "07:00 - 07:45", type: "🚗 Di chuyển", title: "Di chuyển Mèo Vạc → Bến thuyền Hẻm Tu Sản", location: "Mèo Vạc → Bến thuyền Hẻm Tu Sản", isHighlight: false, icon: "fa-route", imageUrl: "https://i1-dulich.vnecdn.net/2023/08/15/DV3-8849-1692098166.jpg?w=0&h=0&q=100&dpr=1&fit=crop&s=EGP7-7eKZTOPoQlNZAvJfg" },
			{ time: "07:45 - 08:00", type: "📸 Check-in", title: "Bến thuyền hẻm Tu Sản", location: "Bến thuyền Hẻm Tu Sản", isHighlight: false, icon: "fa-camera" },
			{ time: "08:00 - 10:00", type: "🛥️ Đi thuyền", title: "Đi thuyền trên Sông Nho Quế", location: "Sông Nho Quế", isHighlight: true, icon: "fa-ship" },
			{ time: "10:00 - 10:45", type: "🚗 Di chuyển", title: "Di chuyển Bến thuyền Hẻm Tu Sản → Mèo Vạc (Dư thời gian thì sẽ đi Kho Tấu Viewpoint)", location: "Bến thuyền Hẻm Tu Sản → Mèo Vạc", isHighlight: false, icon: "fa-route" },
			{ time: "10:45 - 11:00", type: "🏠 Trả phòng", title: "Trả phòng Lo Lo Guesthouse", location: "Lo Lo Guesthouse", isHighlight: false, icon: "fa-bed" },
			{ time: "11:00 - 12:00", type: "🍱 Ăn trưa", title: "Ăn trưa tại Mèo Vạc", location: "Mèo Vạc", isHighlight: false, icon: "fa-utensils" },
			{ time: "12:00 - 13:00", type: "🚗 Di chuyển", title: "Di chuyển Mèo Vạc → Dốc cua chữ M", location: "Mèo Vạc → Dốc cua chữ M", isHighlight: false, icon: "fa-route" },
			{ time: "13:00 - 13:15", type: "📸 Check-in", title: "M shape turn View point", location: "Dốc cua chữ M", isHighlight: true, icon: "fa-camera" },
			{ time: "13:15 - 13:30", type: "🚗 Di chuyển", title: "Di chuyển Dốc cua chữ M → Thị trấn Mậu Duệ", location: "Dốc cua chữ M → Thị trấn Mậu Duệ", isHighlight: false, icon: "fa-route" },
			{ time: "13:30 - 14:00", type: "🚗 Di chuyển", title: "Di chuyển Thị trấn Mậu Duệ → Điểm ngắm Mậu Duệ", location: "Thị trấn Mậu Duệ → Điểm ngắm Mậu Duệ", isHighlight: false, icon: "fa-route" },
			{ time: "14:00 - 14:15", type: "📸 Check-in", title: "Điểm ngắm Mậu Duệ", location: "Điểm ngắm Mậu Duệ", isHighlight: false, icon: "fa-mountain" },
			{ time: "14:15 - 14:30", type: "🚗 Di chuyển", title: "Di chuyển Mậu Duệ → Trạm Thông Tin Du Già", location: "Mậu Duệ → Trạm Thông Tin Du Già", isHighlight: false, icon: "fa-route" },
			{ time: "14:30 - 15:00", type: "📸 Check-in", title: "Trạm Thông Tin Du Già", location: "Trạm Thông Tin Du Già", isHighlight: true, icon: "fa-camera" },
			{ time: "15:00 - 16:00", type: "🚗 Di chuyển", title: "Di chuyển Trạm Thông Tin Du Già → Homestay", location: "Trạm Thông Tin Du Già → Falls Junction Homestay", isHighlight: false, icon: "fa-route", imageUrl: "assets/images/tram_thong_tin_du_gia.jpg" },
			{ time: "16:00 - 16:30", type: "🏠 Nhận phòng", title: "Nhận phòng Falls Junction Homestay", location: "Falls Junction Homestay, Du Già", isHighlight: false, icon: "fa-bed" },
			{ time: "16:30 - 16:40", type: "🚗 Di chuyển", title: "Di chuyển Homestay → Thác Du Già", location: "Falls Junction Homestay → Thác Du Già", isHighlight: false, icon: "fa-route" },
			{ time: "16:40 - 17:30", type: "🌄 Ngắm cảnh / tắm thác", title: "Ngắm cảnh / tắm thác tại Thác Du Già", location: "Thác Du Già", isHighlight: true, icon: "fa-water" },
			{ time: "17:30 - 19:00", type: "🏠 Nghỉ ngơi", title: "Nghỉ ngơi tại Falls Junction Homestay", location: "Falls Junction Homestay", isHighlight: false, icon: "fa-bed" },
			{ time: "19:00 - 20:30", type: "🍲 Ăn tối", title: "Ăn tối tại Du Già", location: "Du Già", isHighlight: false, icon: "fa-utensils" },
			{ time: "22:00", type: "🌙 Kết thúc ngày", title: "Kết thúc ngày — Ngủ tại Du Già", location: "Falls Junction Homestay, Du Già", isHighlight: false, icon: "fa-moon" }
		];

		const day4Data = [
			{ time: "06:00", type: "🚗 Khởi hành", title: "Khởi hành từ Du Già", location: "Du Già", isHighlight: false, icon: "fa-motorcycle" },
			{ time: "06:00 - 09:30", type: "🚗 Di chuyển", title: "Di chuyển từ Du Già về TP. Hà Giang", location: "Du Già → TP. Hà Giang", isHighlight: false, icon: "fa-route" },
			{ time: "06:00 - 06:30", type: "🌄 Ngắm cảnh", title: "Vườn Quốc Gia Du Già", location: "Vườn Quốc Gia Du Già", isHighlight: true, icon: "fa-tree" },
			{ time: "06:00 - 06:30", type: "🌄 Ngắm cảnh", title: "Đèo gió Minh Sơn", location: "Đèo gió Minh Sơn", isHighlight: true, icon: "fa-wind" },
			{ time: "06:30 - 07:30", type: "🚗 Di chuyển", title: "Bắc Giáp", location: "Bắc Giáp", isHighlight: false, icon: "fa-route" },
			{ time: "07:30 - 07:45", type: "🚗 Di chuyển", title: "Quốc lộ 34", location: "Quốc lộ 34", isHighlight: false, icon: "fa-road" },
			{ time: "07:45 - 08:15", type: "📸 Check-in", title: "P'apiu Resort, con đường thổ cẩm", location: "P'apiu Resort", isHighlight: false, icon: "fa-camera", imageUrl: "assets/images/ngay_07_12_2026.jpeg" },
			{ time: "08:15 - 08:30", type: "⏸️ Nghỉ chân", title: "Rest stop Ha Giang Loop", location: "Rest stop Ha Giang Loop", isHighlight: false, icon: "fa-mug-hot" },
			{ time: "08:30 - 09:00", type: "📸 Check-in", title: "Hà Giang cột mốc số 0", location: "TP. Hà Giang", isHighlight: false, icon: "fa-flag-checkered" },
			{ time: "09:30 - 09:35", type: "🛵 Trả xe", title: "Trả xe máy tại điểm thuê", location: "TP. Hà Giang", isHighlight: false, icon: "fa-motorcycle" },
			{ time: "09:35 - 09:45", type: "🚗 Di chuyển", title: "Di chuyển ra Bến xe TP Hà Giang", location: "Bến xe TP. Hà Giang", isHighlight: false, icon: "fa-bus" },
			{ time: "09:45 - 16:00", type: "🚗 Di chuyển", title: "Xe xuất phát về hướng Hà Nội / Nội Bài", location: "TP. Hà Giang → Nội Bài", isHighlight: false, icon: "fa-bus" },
			{ time: "16:00 - 18:00", type: "🎫 Check-in", title: "Check-in tại Sân bay Nội Bài", location: "Sân bay Nội Bài", isHighlight: false, icon: "fa-plane-departure" }
		];

        // Thông tin hình ảnh theo các Ngày
        const dayImagesInfo = {
            1: {
                src: "assets/images/ngay_04_12_2026.jpg",
                fallback: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1000&q=80",
                dateTag: "Hành Trình Ngày 1 (04/12/2026)",
                subtitle: "TP. Hà Giang → Quản Bạ → Yên Minh → Đồng Văn",
                title: "Cổng Trời Quản Bạ & Dốc Thẩm Mã",
                desc: "Hành trình khám phá những con dốc huyền thoại và bản làng văn hóa độc đáo miền đá nở hoa.",
                headerTitle: "Ngày 1: TP. Hà Giang - Yên Minh - Đồng Văn",
                headerSub: "Thứ Sáu, ngày 04/12/2026"
            },
			2: {
				src: "assets/images/ngay_05_12_2026.jpeg",
				fallback: "https://images.unsplash.com/photo-1626014903708-ec92745e6191?auto=format&fit=crop&w=1000&q=80",
				dateTag: "Hành Trình Ngày 2 (05/12/2026)",
				subtitle: "Đồng Văn → Lũng Cú → Mã Pí Lèng → Mèo Vạc",
				title: "Cột cờ Lũng Cú & Điểm Cực Bắc",
				desc: "Điểm Cột cờ Lũng Cú & Điểm Cực Bắc, Chinh phục đỉnh đèo hùng vĩ nhất Việt Nam.",
				headerTitle: "Ngày 2: Lũng Cú - Mã Pí Lèng - Mèo Vạc",
				headerSub: "Thứ Bảy, ngày 05/12/2026"
			},
            3: {
                src: "assets/images/ngay_06_12_2026.png",
                fallback: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
                dateTag: "Hành Trình Ngày 3 (06/12/2026)",
                subtitle: "Mèo Vạc → Mậu Duệ → Du Già",
                title: "Mã Pí Lèng & Sông Nho Quế",
                desc: "Chinh phục đỉnh đèo hùng vĩ nhất Việt Nam và đi thuyền trên dòng Nho Quế xanh ngọc bích.",
                headerTitle: "Ngày 3: Mèo Vạc - Mậu Duệ - Du Già",
                headerSub: "Chủ Nhật, ngày 06/12/2026"
            },
            4: {
                src: "assets/images/ngay_07_12_2026.jpeg",
                fallback: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
                dateTag: "Hành Trình Ngày 4 (07/12/2026)",
                subtitle: "Du Già → Đường 195B → TP. Hà Giang",
                title: "Trở Về Thành Phố Hà Giang",
                desc: "Hoàn tất vòng cung Hà Giang Loop đầy tự hào và lưu giữ những kỷ niệm vô giá.",
                headerTitle: "Ngày 4: Du Già - TP. Hà Giang (Hoàn thành)",
                headerSub: "Thứ Hai, ngày 07/12/2026"
            }
        };

        // Hàm Render Timeline
        function renderTimeline(data, containerId) {
            const container = document.getElementById(containerId);
            if (!container) return;

            let html = '<div class="timeline-line"></div>';

            data.forEach((item, index) => {
                const isStar = item.isHighlight;
                const itemImages = item.imageUrl ? (Array.isArray(item.imageUrl) ? item.imageUrl : [item.imageUrl]) : [];
                const hasImages = itemImages.length > 0;
                const imageArgument = JSON.stringify(itemImages);

                html += `
                <div class="relative flex items-start group z-10 transition-all duration-300 hover:-translate-y-0.5">
                    
                    <!-- Nốt chấm Timeline (Icon Node) -->
                    <div class="shrink-0 w-12 h-12 rounded-full border-4 ${isStar ? 'border-amber-400 bg-amber-500 text-white shadow-lg shadow-amber-500/30 ring-4 ring-amber-100' : 'border-white bg-hg-forest text-white shadow-md'} flex items-center justify-center font-bold text-sm relative z-10 transition-transform group-hover:scale-110">
                        ${isStar ? '<i class="fa-solid fa-star text-base"></i>' : `<i class="fa-solid ${item.icon || 'fa-location-dot'} text-xs"></i>`}
                    </div>

                    <!-- Thẻ Nội Dung (Content Card) -->
                    <div class="ml-3 sm:ml-4 flex-1">
                        <div class="p-4 sm:p-5 rounded-2xl transition-all duration-200 border ${isStar ? 'bg-gradient-to-r from-amber-50/90 via-orange-50/60 to-white border-amber-300 highlight-card' : 'bg-white border-gray-100 hover:border-hg-leaf/40 hover:shadow-md'} ${hasImages ? 'cursor-pointer hover:ring-2 hover:ring-hg-leaf/40' : ''}" ${item.imageUrl ? `role="button" tabindex="0" title="Nhấn để xem ảnh địa điểm" onclick='showTimelineImage(${imageArgument})' onkeydown="if(event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showTimelineImage(${imageArgument}); }"` : ""}>
                            
                            <!-- Header thông tin thời gian & badge -->
                            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                                <div class="flex items-center gap-2">
                                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${isStar ? 'bg-amber-500 text-white shadow-sm' : 'bg-hg-stone text-hg-forest'}">
                                        <i class="fa-regular fa-clock"></i> ${item.time}
                                    </span>
                                    <span class="text-xs font-bold text-gray-500">${item.type}</span>
                                </div>

                                ${isStar ? `
                                    <span class="inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-800 bg-amber-200/80 px-2.5 py-0.5 rounded-full border border-amber-400">
                                        <i class="fa-solid fa-star text-amber-600"></i> ĐIỂM NHẤN
                                    </span>
                                ` : ''}
                            </div>

                            <!-- Tiêu đề & Địa điểm -->
                            <h3 class="text-base sm:text-lg font-bold text-gray-900 ${isStar ? 'text-amber-950' : ''}">
                                ${item.title}
                            </h3>

                            <div class="flex items-start gap-1.5 text-xs text-gray-600 mt-1">
                                <i class="fa-solid fa-location-dot text-hg-terracotta mt-0.5 shrink-0"></i>
                                <span class="font-medium">${item.location}</span>
                            </div>

                            <!-- Ghi chú nếu là điểm highlight -->
                            ${item.note ? `
                                <div class="mt-3 pt-2.5 border-t border-amber-200/60 text-xs text-amber-900/80 italic flex items-start gap-1.5">
                                    <i class="fa-solid fa-quote-left text-amber-500/70 text-sm shrink-0 mt-0.5"></i>
                                    <span>${item.note}</span>
                                </div>
                            ` : ''}

                        </div>
                    </div>
                </div>
                `;
            });

            container.innerHTML = html;
        }

        let galleryImages = [];
        let galleryIndex = 0;
        let galleryTouchStartX = null;

        function setGallery(images) {
            galleryImages = (Array.isArray(images) ? images : [images]).filter(Boolean);
            galleryIndex = 0;
            renderGalleryImage();
        }

        function renderGalleryImage() {
            const imgEl = document.getElementById('dayImage');
            if (!imgEl || galleryImages.length === 0) return;
            imgEl.src = galleryImages[galleryIndex];
            const zoomOverlay = document.getElementById('imageZoomOverlay');
            const zoomedImage = document.getElementById('zoomedImage');
            if (zoomOverlay && !zoomOverlay.classList.contains('hidden') && zoomedImage) {
                zoomedImage.src = galleryImages[galleryIndex];
                zoomedImage.alt = imgEl.alt || 'Ảnh phóng to';
            }
            const hasMultiple = galleryImages.length > 1;
            const prev = document.getElementById('imagePrev');
            const next = document.getElementById('imageNext');
            const counter = document.getElementById('imageCounter');
            [prev, next].forEach(button => {
                if (!button) return;
                button.classList.toggle('hidden', !hasMultiple);
                button.classList.toggle('flex', hasMultiple);
            });
            if (counter) {
                counter.textContent = (galleryIndex + 1) + '/' + galleryImages.length;
                counter.classList.toggle('hidden', !hasMultiple);
            }
            const zoomPrev = document.getElementById('zoomImagePrev');
            const zoomNext = document.getElementById('zoomImageNext');
            const zoomCounter = document.getElementById('zoomImageCounter');
            [zoomPrev, zoomNext].forEach(button => {
                if (!button) return;
                button.classList.toggle('hidden', !hasMultiple);
                button.classList.toggle('flex', hasMultiple);
            });
            if (zoomCounter) {
                zoomCounter.textContent = (galleryIndex + 1) + '/' + galleryImages.length;
                zoomCounter.classList.toggle('hidden', !hasMultiple);
            }
        }

        function changeGalleryImage(direction) {
            if (galleryImages.length < 2) return;
            galleryIndex = (galleryIndex + direction + galleryImages.length) % galleryImages.length;
            renderGalleryImage();
        }

        function handleGalleryTouchStart(event) {
            galleryTouchStartX = event.changedTouches[0].clientX;
        }

        function handleGalleryTouchEnd(event) {
            if (galleryTouchStartX === null) return;
            const deltaX = event.changedTouches[0].clientX - galleryTouchStartX;
            galleryTouchStartX = null;
            if (Math.abs(deltaX) >= 40) changeGalleryImage(deltaX < 0 ? 1 : -1);
        }

        function showTimelineImage(imageUrls) {
            if (!imageUrls) return;
            setGallery(imageUrls);
            const notice = document.getElementById('imageFallbackNotice');
            if (notice) notice.classList.add('hidden');
        }

        function openImageZoom() {
            const sourceImage = document.getElementById('dayImage');
            const overlay = document.getElementById('imageZoomOverlay');
            const zoomedImage = document.getElementById('zoomedImage');
            if (!sourceImage || !overlay || !zoomedImage || !sourceImage.src) return;

            zoomedImage.src = sourceImage.src;
            zoomedImage.alt = sourceImage.alt || 'Ảnh phóng to';
            overlay.classList.remove('hidden');
            document.body.classList.add('overflow-hidden');
        }

        function closeImageZoom() {
            const overlay = document.getElementById('imageZoomOverlay');
            if (!overlay) return;
            overlay.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        }

        // Xử lý khi ảnh local assets/images/ngay_04_12_2026.jpg lỗi hoặc chưa có sẵn
        function handleImageError(imgElement) {
            const currentTab = window.currentActiveTab || 1;
            const info = dayImagesInfo[currentTab];
            
            // Dùng ảnh placeholder đẹp mắt từ Unsplash
            if (imgElement.src !== info.fallback) {
                imgElement.src = info.fallback;
            }
            
            // Hiện thông báo hướng dẫn
            const notice = document.getElementById('imageFallbackNotice');
            if (notice) notice.classList.remove('hidden');
        }

        // Hàm chuyển tab Ngày
        function switchTab(dayNumber) {
            window.currentActiveTab = dayNumber;

            // Update Tab Button Styles
            for (let i = 1; i <= 4; i++) {
                const btn = document.getElementById(`tab-btn-${i}`);
                const timeline = document.getElementById(`timeline-day-${i}`);
                
                if (i === dayNumber) {
                    btn.className = "tab-btn px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-200 bg-hg-forest text-white shadow-md flex items-center gap-2";
                    if (timeline) timeline.classList.remove('hidden');
                } else {
                    btn.className = "tab-btn px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-200 bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center gap-2";
                    if (timeline) timeline.classList.add('hidden');
                }
            }

            // Update Image & Text bên trái
            const info = dayImagesInfo[dayNumber];
            const imgEl = document.getElementById('dayImage');
            const notice = document.getElementById('imageFallbackNotice');
            
            if (notice) notice.classList.add('hidden'); // Reset notice
            
            if (imgEl) {
                setGallery(info.src);
                imgEl.alt = info.title;
            }

            document.getElementById('imgDateTag').innerText = info.dateTag;
            document.getElementById('imgSubtitle').innerText = info.subtitle;
            document.getElementById('imgTitle').innerText = info.title;
            document.getElementById('imgDesc').innerText = info.desc;

            // Update Main Title ở Timeline
            document.getElementById('currentDayTitle').innerText = info.headerTitle;
            document.getElementById('currentDaySubtitle').innerText = info.headerSub;
        }

        // Khởi tạo trang web khi tải xong
        window.addEventListener('keydown', event => {
            if (event.key === 'Escape') closeImageZoom();
        });

        window.addEventListener('DOMContentLoaded', () => {
            // Render dữ liệu các ngày
            renderTimeline(day1Data, 'timeline-day-1');
            renderTimeline(day2Data, 'timeline-day-2');
            renderTimeline(day3Data, 'timeline-day-3');
            renderTimeline(day4Data, 'timeline-day-4');

            const imageViewer = document.getElementById('imageViewer');
            if (imageViewer) {
                imageViewer.style.touchAction = 'pan-y';
                imageViewer.addEventListener('touchstart', handleGalleryTouchStart, { passive: true });
                imageViewer.addEventListener('touchend', handleGalleryTouchEnd, { passive: true });
            }

            // Set mặc định Ngày 1
            switchTab(1);
        });
    