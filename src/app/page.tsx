import Head from "next/head";
import Image from "next/image";

const projects = [
  {
    title: "Căn hộ anh Thắng",
    location: "Lô 41 An Đồn 4",
    imageCount: 13,
    cover: "/DU_AN/CAN HO ANH THANG _ LO 41 AN DON 4/IMG_2275.jpg",
    previews: [
      "/DU_AN/CAN HO ANH THANG _ LO 41 AN DON 4/IMG_2291.jpg",
      "/DU_AN/CAN HO ANH THANG _ LO 41 AN DON 4/IMG_2310.jpg",
      "/DU_AN/CAN HO ANH THANG _ LO 41 AN DON 4/IMG_2330.jpg",
    ],
  },
  {
    title: "Căn hộ anh Thành Hà Nội",
    location: "72 Phan Trọng Tuệ",
    imageCount: 5,
    cover:
      "/DU_AN/CAN HO ANH THANH HA NOI_ 72 PHAN TRONG TUE/z6487093721338_b0f4e47b955c7fef89b931e196ba68af.jpg",
    previews: [
      "/DU_AN/CAN HO ANH THANH HA NOI_ 72 PHAN TRONG TUE/z6487093723746_3b4357cb5009033de9a72291d79dd193.jpg",
      "/DU_AN/CAN HO ANH THANH HA NOI_ 72 PHAN TRONG TUE/z6487093745863_5b0e5641102e9fc00cfb60a7ba76e600.jpg",
      "/DU_AN/CAN HO ANH THANH HA NOI_ 72 PHAN TRONG TUE/z6487148362640_e10ca3a94aa845b64e852973a2efeb84.jpg",
    ],
  },
  {
    title: "Căn hộ lưu trú chú Anh",
    location: "12 Vũ Văn Dũng",
    imageCount: 10,
    cover:
      "/DU_AN/CAN HO LUU TRU CHU ANH_ 12 Vu Van Dung/z6483412095567_dd221d18021ad33c36a265acf72393a4.jpg",
    previews: [
      "/DU_AN/CAN HO LUU TRU CHU ANH_ 12 Vu Van Dung/z6483412107959_84bb729d4ac50ee79fd6dd2f696f4446.jpg",
      "/DU_AN/CAN HO LUU TRU CHU ANH_ 12 Vu Van Dung/z6483412121154_978d38c3879b649264549216ef200fc7.jpg",
      "/DU_AN/CAN HO LUU TRU CHU ANH_ 12 Vu Van Dung/z6483412248655_b08d801cc1ce830d54ee7f66b61e48df.jpg",
    ],
  },
  {
    title: 'Nhà chị Hải',
    location: "24 Lê Hữu Trác, An Lộc",
    imageCount: 7,
    cover:
      "/DU_AN/NHA CHI HAI ANH LOC. 24 LE HUU TRAC/z7762099567570_ab7189aac3e60e417c6758e60614895e.jpg",
    previews: [
      "/DU_AN/NHA CHI HAI ANH LOC. 24 LE HUU TRAC/z7762099582743_39924d612374f024bae13a02eceaea86.jpg",
      "/DU_AN/NHA CHI HAI ANH LOC. 24 LE HUU TRAC/z7762099591082_4538fec69d092d977815c2cc493f34ce.jpg",
      "/DU_AN/NHA CHI HAI ANH LOC. 24 LE HUU TRAC/z7762099603064_b64a973b3b98d952415ef473b7e514f0.jpg",
    ],
  },
  {
    title: "Nhà ở anh Long",
    location: "K49-03 Nguyễn Văn Thoại",
    imageCount: 10,
    cover:
      "/DU_AN/NHA O A LONG_ K49-03 NGUYEN VAN THOAI/z6434059332101_f56d887c425b7353c9ba65779d844a7c.jpg",
    previews: [
      "/DU_AN/NHA O A LONG_ K49-03 NGUYEN VAN THOAI/z6434059368150_8e8765662fc76d3d0dbd2e7eb30b43b7.jpg",
      "/DU_AN/NHA O A LONG_ K49-03 NGUYEN VAN THOAI/z6434059428271_18c92d8c844e93b502b8a4bf8aa6b842.jpg",
      "/DU_AN/NHA O A LONG_ K49-03 NGUYEN VAN THOAI/z6434059430766_e23be630339e464ac7a82f98e3128c6a.jpg",
    ],
  },
  {
    title: "Nhà ở anh Quốc Việt",
    location: "268 Nguyễn Hiến Lê",
    imageCount: 9,
    cover:
      "/DU_AN/NHA O A QUOC VIET. 268  nguyen hien le/z3843999454857_dd6abc6db32d41ba9ec65b7e28816695.jpg",
    previews: [
      "/DU_AN/NHA O A QUOC VIET. 268  nguyen hien le/z3843999463155_3027c6310496b35136ed955d9ed101f8.jpg",
      "/DU_AN/NHA O A QUOC VIET. 268  nguyen hien le/z6475917921353_5346d850304892536e35e923f0417f6b.jpg",
      "/DU_AN/NHA O A QUOC VIET. 268  nguyen hien le/z6475917934608_23ebd905a55dba7f3c92667b3c0fa274.jpg",
    ],
  },
  {
    title: "Nhà ở chú Chương",
    location: "Lô 87, 88 Cồn Dầu 14",
    imageCount: 11,
    cover:
      "/DU_AN/NHA O CHU CHUONG. LO 87,88 CON DAU 14/z6434059325203_377aea992be6a1ddaf484bb05eebd3c8.jpg",
    previews: [
      "/DU_AN/NHA O CHU CHUONG. LO 87,88 CON DAU 14/z6434079014835_1b5c9751da035c8ecbc2d791ad4c5e08.jpg",
      "/DU_AN/NHA O CHU CHUONG. LO 87,88 CON DAU 14/z6442010475710_392b74c0b892675f08aa72b16ec81561.jpg",
      "/DU_AN/NHA O CHU CHUONG. LO 87,88 CON DAU 14/z6442010657722_cd5ba4ce80b7bd8742a8a90259d61553.jpg",
    ],
  },
  {
    title: "Nhà ở chú Sơn",
    location: "72 Phan Huy Chú",
    imageCount: 8,
    cover:
      "/DU_AN/NHA O CHU SON. 72 PHAN HUY CHU/z6442000455565_10a2dc5d3aa4eac369f900e63ddf43d6.jpg",
    previews: [
      "/DU_AN/NHA O CHU SON. 72 PHAN HUY CHU/z6442032911863_823a5296608224785b8b1316fd108367.jpg",
      "/DU_AN/NHA O CHU SON. 72 PHAN HUY CHU/z6442032929588_fbdf1a7eecf12e590c64933b0ad1784e.jpg",
      "/DU_AN/NHA O CHU SON. 72 PHAN HUY CHU/z6487148258671_a16ac887b5ce683e034c6d2db035bb9e.jpg",
    ],
  },
  {
    title: "Showroom CPG",
    location: "103 Nguyễn Nhược Pháp",
    imageCount: 8,
    cover:
      "/DU_AN/SHOWROOM CPG_ 103 NGUYEN NHUOC PHAP/z3448535144033_2803f6feae5bc5e74580efd6ee91d52b.jpg",
    previews: [
      "/DU_AN/SHOWROOM CPG_ 103 NGUYEN NHUOC PHAP/z3465735395364_87c268cf1fee75de1fa3a4c85a56f432.jpg",
      "/DU_AN/SHOWROOM CPG_ 103 NGUYEN NHUOC PHAP/z3531200623439_424cee99e3826c0360b593cb5fde2790.jpg",
      "/DU_AN/SHOWROOM CPG_ 103 NGUYEN NHUOC PHAP/z3749795160803_3f77864c1979e382bbaf14bb8a3d2f44.jpg",
    ],
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Giới Thiệu SMA Vina</title>
        <meta
          name="description"
          content="Công ty chuyên thiết kế và thi công công trình nhà ở với chất lượng hàng đầu."
        />
      </Head>

      <div className="min-h-screen bg-gray-100 text-gray-900">
        {/* Hero Section */}
        <div
          className="relative w-full h-[500px] bg-cover bg-center flex items-center justify-center"
          style={{ backgroundImage: "url('/images/morden-house-01.jpg')" }}
        >
          <div
            className="p-6 rounded-lg text-center text-white"
            style={{ backgroundColor: "rgba(37, 99, 235, 0.8)" }}
          >
            <h1 className="text-4xl font-bold">SMA VINA</h1>
            <p className="mt-2 text-lg">
              Công ty TNHH thiết kế và xây dựng SMA
            </p>
            <p className="mt-2 text-lg">
              Chuyên thiết kế & thi công công trình nhà ở hiện đại
            </p>
            <h2 className="mt-2 text-lg">Chất Lượng Làm Nên Uy Tín</h2>
          </div>
        </div>

        {/* Dịch vụ */}
        <section id="dich-vu" className="py-16 text-center">
          <h2 className="text-3xl font-semibold mb-8">Dịch Vụ Của Chúng Tôi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "Thiết kế kiến trúc & nội thất",
                desc: "Sáng tạo, tối ưu công năng, phù hợp phong cách sống.",
                icon: "🏠",
              },
              {
                title: "Thi công trọn gói",
                desc: "Từ phần thô đến hoàn thiện, đảm bảo chất lượng cao.",
                icon: "🔨",
              },
              {
                title: "Cải tạo, nâng cấp",
                desc: "Giúp không gian cũ trở nên hiện đại và tiện nghi hơn.",
                icon: "🛠",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center"
              >
                <span className="text-4xl">{service.icon}</span>
                <h3 className="text-xl font-semibold mt-3">{service.title}</h3>
                <p className="mt-2 text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Block Giới Thiệu Công Ty */}
        <section className="py-16 bg-white text-center mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-semibold mb-6">Về Chúng Tôi</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              SMA Vina là công ty chuyên thiết kế và thi công công trình nhà ở,
              với sứ mệnh đặt chất lượng lên hàng đầu. Chúng tôi không chỉ tạo
              ra những không gian sống đẹp mắt mà còn đảm bảo sự bền vững, tiện
              nghi theo thời gian.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mt-4">
              Với kinh nghiệm qua nhiều công trình thực tế, SMA Vina đã không
              ngừng cải tiến quy trình thiết kế và thi công, đúc rút được những
              giải pháp tối ưu cho công trình dân dụng.
            </p>
          </div>
        </section>

        {/* Dự Án Tiêu Biểu */}
        <section id="du-an" className="py-16 bg-gray-200 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-semibold">Dự Án Thực Tế</h2>
              <p className="mt-3 text-lg text-gray-700 max-w-3xl mx-auto">
                Hình ảnh được cập nhật từ các công trình SMA đã thiết kế và thi
                công thực tế, trải dài từ nhà ở, căn hộ đến showroom.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="overflow-hidden rounded-2xl bg-white shadow-lg"
                >
                  <div className="relative">
                    <Image
                      src={project.cover}
                      alt={project.title}
                      className="h-72 w-full object-cover"
                      width={900}
                      height={700}
                    />
                    <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-gray-900">
                      {project.imageCount} hình ảnh
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
                      Công trình đã thực hiện
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-gray-900">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-gray-600">{project.location}</p>

                    <div className="mt-5 grid grid-cols-3 gap-3">
                      {project.previews.map((preview, index) => (
                        <div
                          key={preview}
                          className="overflow-hidden rounded-xl bg-gray-100"
                        >
                          <Image
                            src={preview}
                            alt={`${project.title} - ảnh ${index + 1}`}
                            className="h-24 w-full object-cover"
                            width={240}
                            height={180}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div
          id="lien-he"
          className="w-full mt-10 pb-20 px-6 flex flex-col md:flex-row justify-center items-center gap-6"
        >
          {/* Block Liên Hệ */}
          <div>
            <h2 className="text-3xl font-semibold mb-6">
              Liên Hệ Với Chúng Tôi
            </h2>
            <p className="text-lg mb-4">
              📍 Địa chỉ: 03 Trần Xuân Lê, P. Thanh Khê Đông, Q. Thanh Khê, TP.
              Đà Nẵng
            </p>
            <p className="text-lg mb-4">📞 Hotline: 0905720520, 0931124789</p>
            <p className="text-lg mb-4">📧 Email: smaxddn@gmail.com</p>
            <a
              href="tel:0905720520"
              className="bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-bold shadow-lg hover:bg-blue-700 transition"
            >
              Gọi Ngay
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
