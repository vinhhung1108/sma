"use client";

import Head from "next/head";
import Image from "next/image";
import { useEffect, useState } from "react";

const projects = [
  {
    title: "Căn hộ anh Thắng",
    location: "Lô 41 An Đồn 4",
    cover: "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/img-2275.jpg",
    images: [
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/img-2275.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/img-2291.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/img-2310.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/img-2316.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/img-2321.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/img-2330.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/z6839096299917-d581260049681952895a01e8e5ef2553.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/z6839096299939-8172a6fbd46a4df7f787a241f8419fc5.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/z6839096299940-7228e062b72e14e6a7c081f537403dc8.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/z7306399931392-4e0ebd2108e7fb6ebeae5b610d55d96d.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/z7306399941703-7e20c9abb941d328d814fd2a6c356f1c.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/z7306400008721-2728d01db708ffaedf91931089082487.jpg",
      "/DU_AN/can-ho-anh-thang-lo-41-an-don-4/z7404330104439-e70283d064a6cd80bd1b3a384646e0c1.jpg",
    ],
  },
  {
    title: "Căn hộ anh Thành Hà Nội",
    location: "72 Phan Trọng Tuệ",
    cover:
      "/DU_AN/can-ho-anh-thanh-ha-noi-72-phan-trong-tue/z6487093721338-b0f4e47b955c7fef89b931e196ba68af.jpg",
    images: [
      "/DU_AN/can-ho-anh-thanh-ha-noi-72-phan-trong-tue/z6487093721338-b0f4e47b955c7fef89b931e196ba68af.jpg",
      "/DU_AN/can-ho-anh-thanh-ha-noi-72-phan-trong-tue/z6487093723746-3b4357cb5009033de9a72291d79dd193.jpg",
      "/DU_AN/can-ho-anh-thanh-ha-noi-72-phan-trong-tue/z6487093745863-5b0e5641102e9fc00cfb60a7ba76e600.jpg",
      "/DU_AN/can-ho-anh-thanh-ha-noi-72-phan-trong-tue/z6487148357617-8f2dbb53ac17547762c37bac56203f5d.jpg",
      "/DU_AN/can-ho-anh-thanh-ha-noi-72-phan-trong-tue/z6487148362640-e10ca3a94aa845b64e852973a2efeb84.jpg",
    ],
  },
  {
    title: "Căn hộ lưu trú chú Anh",
    location: "12 Vũ Văn Dũng",
    cover:
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412095567-dd221d18021ad33c36a265acf72393a4.jpg",
    images: [
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412095567-dd221d18021ad33c36a265acf72393a4.jpg",
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412104833-0f8171ba0114afc855a495d2ca2521c4.jpg",
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412107851-cd6779100052a64b1dda5d7e213c433d.jpg",
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412107959-84bb729d4ac50ee79fd6dd2f696f4446.jpg",
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412112165-31e43986c4aab7c5f6524693674eac52.jpg",
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412112310-4466fdf378dc0fdb1f7967ec2f83da15.jpg",
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412121154-978d38c3879b649264549216ef200fc7.jpg",
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412232633-c758b389ff4bd04af1003e66e65a1433.jpg",
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412246705-33bb1524972f6c8a74a6c4c145ee04d7.jpg",
      "/DU_AN/can-ho-luu-tru-chu-anh-12-vu-van-dung/z6483412248655-b08d801cc1ce830d54ee7f66b61e48df.jpg",
    ],
  },
  {
    title: "Nhà chị Hải",
    location: "24 Lê Hữu Trác, An Lộc",
    cover:
      "/DU_AN/nha-chi-hai-anh-loc/z7762099567570-ab7189aac3e60e417c6758e60614895e.jpg",
    images: [
      "/DU_AN/nha-chi-hai-anh-loc/z7762099567570-ab7189aac3e60e417c6758e60614895e.jpg",
      "/DU_AN/nha-chi-hai-anh-loc/z7762099576859-9afabda9d2e56c2476f5886a1c863705.jpg",
      "/DU_AN/nha-chi-hai-anh-loc/z7762099582743-39924d612374f024bae13a02eceaea86.jpg",
      "/DU_AN/nha-chi-hai-anh-loc/z7762099591082-4538fec69d092d977815c2cc493f34ce.jpg",
      "/DU_AN/nha-chi-hai-anh-loc/z7762099598602-9dfbdc2729aea2978797c1e6d07b7782.jpg",
      "/DU_AN/nha-chi-hai-anh-loc/z7762099600188-5b287a0df8d23cabdf3eb85754cbb1c1.jpg",
      "/DU_AN/nha-chi-hai-anh-loc/z7762099603064-b64a973b3b98d952415ef473b7e514f0.jpg",
    ],
  },
  {
    title: "Nhà ở anh Long",
    location: "K49-03 Nguyễn Văn Thoại",
    cover:
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059332101-f56d887c425b7353c9ba65779d844a7c.jpg",
    images: [
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059332101-f56d887c425b7353c9ba65779d844a7c.jpg",
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059337747-b7adf2c99cc28945d57c3044a390bfa8.jpg",
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059362226-d87a67c187817b40fdc38fa16ed1ba88.jpg",
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059368150-8e8765662fc76d3d0dbd2e7eb30b43b7.jpg",
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059369794-b4faf16c01ed02a775d2c50e11dd1268.jpg",
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059379687-9f0818b5cedaff46fe1ce6e8b9e60aa2.jpg",
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059419131-c1e96a3720cabff6d03bd54a31dad094.jpg",
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059428271-18c92d8c844e93b502b8a4bf8aa6b842.jpg",
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059428453-90c9bb96b537d9427e49d2fcd845234f.jpg",
      "/DU_AN/nha-o-a-long-k49-03-nguyen-van-thoai/z6434059430766-e23be630339e464ac7a82f98e3128c6a.jpg",
    ],
  },
  {
    title: "Nhà ở anh Quốc Việt",
    location: "268 Nguyễn Hiến Lê",
    cover:
      "/DU_AN/nha-o-a-quoc-viet/z3843999454857-dd6abc6db32d41ba9ec65b7e28816695.jpg",
    images: [
      "/DU_AN/nha-o-a-quoc-viet/z3843999454857-dd6abc6db32d41ba9ec65b7e28816695.jpg",
      "/DU_AN/nha-o-a-quoc-viet/z3843999463155-3027c6310496b35136ed955d9ed101f8.jpg",
      "/DU_AN/nha-o-a-quoc-viet/z3844033683626-eab95e5dcd481bb52e5f112ab6761662-1.jpg",
      "/DU_AN/nha-o-a-quoc-viet/z3844033683626-eab95e5dcd481bb52e5f112ab6761662.jpg",
      "/DU_AN/nha-o-a-quoc-viet/z6475917895855-03a4fad3fbf764371137c61c2175a125.jpg",
      "/DU_AN/nha-o-a-quoc-viet/z6475917915985-7818d6ce213392f233064c6dd30ffe11.jpg",
      "/DU_AN/nha-o-a-quoc-viet/z6475917921353-5346d850304892536e35e923f0417f6b.jpg",
      "/DU_AN/nha-o-a-quoc-viet/z6475917930583-72c99985da885b823e671f9cff73d4d4.jpg",
      "/DU_AN/nha-o-a-quoc-viet/z6475917934608-23ebd905a55dba7f3c92667b3c0fa274.jpg",
    ],
  },
  {
    title: "Nhà ở chú Chương",
    location: "Lô 87, 88 Cồn Dầu 14",
    cover:
      "/DU_AN/nha-o-chu-chuong/z6434059325203-377aea992be6a1ddaf484bb05eebd3c8.jpg",
    images: [
      "/DU_AN/nha-o-chu-chuong/z6434059325203-377aea992be6a1ddaf484bb05eebd3c8.jpg",
      "/DU_AN/nha-o-chu-chuong/z6434079006639-1ec5b11fbcfef9ddb8c454d9d48c334e.jpg",
      "/DU_AN/nha-o-chu-chuong/z6434079014195-cee44e5b9c72ba0a0d7341a428829102.jpg",
      "/DU_AN/nha-o-chu-chuong/z6434079014835-1b5c9751da035c8ecbc2d791ad4c5e08.jpg",
      "/DU_AN/nha-o-chu-chuong/z6434079022147-09d22612596216034ee49d862e410962.jpg",
      "/DU_AN/nha-o-chu-chuong/z6434079028324-d0589bba9a9075b73ab05d7a4baf37fa.jpg",
      "/DU_AN/nha-o-chu-chuong/z6442010070086-e2d8ae556b2336781722934ed0471435.jpg",
      "/DU_AN/nha-o-chu-chuong/z6442010434771-c83d73ab641355b594484aab2f3a0126.jpg",
      "/DU_AN/nha-o-chu-chuong/z6442010475710-392b74c0b892675f08aa72b16ec81561.jpg",
      "/DU_AN/nha-o-chu-chuong/z6442010578044-b3c83a1f84e4638118df5d4c1a7f3b3d.jpg",
      "/DU_AN/nha-o-chu-chuong/z6442010657722-cd5ba4ce80b7bd8742a8a90259d61553.jpg",
    ],
  },
  {
    title: "Nhà ở chú Sơn",
    location: "72 Phan Huy Chú",
    cover:
      "/DU_AN/nha-o-chu-son/z6442000455565-10a2dc5d3aa4eac369f900e63ddf43d6.jpg",
    images: [
      "/DU_AN/nha-o-chu-son/z6442000455565-10a2dc5d3aa4eac369f900e63ddf43d6.jpg",
      "/DU_AN/nha-o-chu-son/z6442000480129-c8f8bf364bd79600549f5d5712d06fe4.jpg",
      "/DU_AN/nha-o-chu-son/z6442032886833-1a16d277da00dbb263a2936e3edf6ca6.jpg",
      "/DU_AN/nha-o-chu-son/z6442032911863-823a5296608224785b8b1316fd108367.jpg",
      "/DU_AN/nha-o-chu-son/z6442032915113-fbe64bada6dc85adfdef5af626202f81.jpg",
      "/DU_AN/nha-o-chu-son/z6442032929588-fbdf1a7eecf12e590c64933b0ad1784e.jpg",
      "/DU_AN/nha-o-chu-son/z6487148251872-bf7bf597173168bcbd77636507734667.jpg",
      "/DU_AN/nha-o-chu-son/z6487148258671-a16ac887b5ce683e034c6d2db035bb9e.jpg",
    ],
  },
  {
    title: "Showroom CPG",
    location: "103 Nguyễn Nhược Pháp",
    cover:
      "/DU_AN/showroom-cpg-103-nguyen-nhuoc-phap/z3448535144033-2803f6feae5bc5e74580efd6ee91d52b.jpg",
    images: [
      "/DU_AN/showroom-cpg-103-nguyen-nhuoc-phap/z3448535144033-2803f6feae5bc5e74580efd6ee91d52b.jpg",
      "/DU_AN/showroom-cpg-103-nguyen-nhuoc-phap/z3448535148633-6f4a8c2bac7d578a9fa1ed1675460808.jpg",
      "/DU_AN/showroom-cpg-103-nguyen-nhuoc-phap/z3465735395364-87c268cf1fee75de1fa3a4c85a56f432.jpg",
      "/DU_AN/showroom-cpg-103-nguyen-nhuoc-phap/z3465735395897-2a1b9ff1c797c2126c4ae7f38d374ca6.jpg",
      "/DU_AN/showroom-cpg-103-nguyen-nhuoc-phap/z3465735397051-e0a32339c93e844565e08d9550263d00.jpg",
      "/DU_AN/showroom-cpg-103-nguyen-nhuoc-phap/z3531200623439-424cee99e3826c0360b593cb5fde2790.jpg",
      "/DU_AN/showroom-cpg-103-nguyen-nhuoc-phap/z3531200647386-94c4965256ee3939d22a4e4aa12f06ae.jpg",
      "/DU_AN/showroom-cpg-103-nguyen-nhuoc-phap/z3749795160803-3f77864c1979e382bbaf14bb8a3d2f44.jpg",
    ],
  },
];

export default function Home() {
  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(
    null
  );
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const activeProject =
    activeProjectIndex === null ? null : projects[activeProjectIndex];

  const openLightbox = (projectIndex: number, imageIndex = 0) => {
    setActiveProjectIndex(projectIndex);
    setActiveImageIndex(imageIndex);
  };

  const closeLightbox = () => {
    setActiveProjectIndex(null);
    setActiveImageIndex(0);
  };

  const showNextImage = () => {
    if (!activeProject) return;
    setActiveImageIndex((current) => (current + 1) % activeProject.images.length);
  };

  const showPreviousImage = () => {
    if (!activeProject) return;
    setActiveImageIndex((current) =>
      (current - 1 + activeProject.images.length) % activeProject.images.length
    );
  };

  useEffect(() => {
    if (!activeProject) return;

    const imageCount = activeProject.images.length;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") {
        setActiveImageIndex((current) => (current + 1) % imageCount);
      }
      if (event.key === "ArrowLeft") {
        setActiveImageIndex((current) => (current - 1 + imageCount) % imageCount);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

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
        <div
          className="relative flex h-[500px] w-full items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: "url('/images/morden-house-01.jpg')" }}
        >
          <div
            className="rounded-lg p-6 text-center text-white"
            style={{ backgroundColor: "rgba(37, 99, 235, 0.8)" }}
          >
            <h1 className="text-4xl font-bold">SMA VINA</h1>
            <p className="mt-2 text-lg">Công ty TNHH thiết kế và xây dựng SMA</p>
            <p className="mt-2 text-lg">
              Chuyên thiết kế & thi công công trình nhà ở hiện đại
            </p>
            <h2 className="mt-2 text-lg">Chất Lượng Làm Nên Uy Tín</h2>
          </div>
        </div>

        <section id="dich-vu" className="py-16 text-center">
          <h2 className="mb-8 text-3xl font-semibold">Dịch Vụ Của Chúng Tôi</h2>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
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
                className="flex flex-col items-center rounded-xl bg-white p-6 shadow-lg"
              >
                <span className="text-4xl">{service.icon}</span>
                <h3 className="mt-3 text-xl font-semibold">{service.title}</h3>
                <p className="mt-2 text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto bg-white px-6 py-16 text-center">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-6 text-3xl font-semibold">Về Chúng Tôi</h2>
            <p className="text-lg leading-relaxed text-gray-700">
              SMA Vina là công ty chuyên thiết kế và thi công công trình nhà ở,
              với sứ mệnh đặt chất lượng lên hàng đầu. Chúng tôi không chỉ tạo
              ra những không gian sống đẹp mắt mà còn đảm bảo sự bền vững, tiện
              nghi theo thời gian.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-700">
              Với kinh nghiệm qua nhiều công trình thực tế, SMA Vina đã không
              ngừng cải tiến quy trình thiết kế và thi công, đúc rút được những
              giải pháp tối ưu cho công trình dân dụng.
            </p>
          </div>
        </section>

        <section id="du-an" className="bg-gray-200 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-semibold">Dự Án Thực Tế</h2>
              <p className="mx-auto mt-3 max-w-3xl text-lg text-gray-700">
                Hình ảnh được cập nhật từ các công trình SMA đã thiết kế và thi
                công thực tế, trải dài từ nhà ở, căn hộ đến showroom.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, projectIndex) => (
                <article
                  key={project.title}
                  className="overflow-hidden rounded-2xl bg-white shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(projectIndex, 0)}
                    className="relative block w-full text-left"
                  >
                    <Image
                      src={project.cover}
                      alt={project.title}
                      className="h-72 w-full object-cover"
                      width={900}
                      height={700}
                    />
                    <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-gray-900">
                      {project.images.length} hình ảnh
                    </div>
                  </button>

                  <div className="p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
                      Công trình đã thực hiện
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-gray-900">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-gray-600">{project.location}</p>

                    <div className="mt-5 grid grid-cols-3 gap-3">
                      {project.images.slice(1, 4).map((image, imageIndex) => (
                        <button
                          key={image}
                          type="button"
                          onClick={() => openLightbox(projectIndex, imageIndex + 1)}
                          className="overflow-hidden rounded-xl bg-gray-100"
                        >
                          <Image
                            src={image}
                            alt={`${project.title} - ảnh ${imageIndex + 2}`}
                            className="h-24 w-full object-cover"
                            width={240}
                            height={180}
                          />
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openLightbox(projectIndex, 0)}
                      className="mt-5 inline-flex rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Xem toàn bộ ảnh
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div
          id="lien-he"
          className="mt-10 flex w-full flex-col items-center justify-center gap-6 px-6 pb-20 md:flex-row"
        >
          <div>
            <h2 className="mb-6 text-3xl font-semibold">Liên Hệ Với Chúng Tôi</h2>
            <p className="mb-4 text-lg">
              📍 Địa chỉ: 03 Trần Xuân Lê, P. Thanh Khê Đông, Q. Thanh Khê, TP.
              Đà Nẵng
            </p>
            <p className="mb-4 text-lg">📞 Hotline: 0905720520, 0931124789</p>
            <p className="mb-4 text-lg">📧 Email: smaxddn@gmail.com</p>
            <a
              href="tel:0905720520"
              className="rounded-full bg-blue-600 px-6 py-3 text-lg font-bold text-white shadow-lg transition hover:bg-blue-700"
            >
              Gọi Ngay
            </a>
          </div>
        </div>

        {activeProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            onClick={closeLightbox}
          >
            <div
              className="relative w-full max-w-6xl rounded-3xl bg-white p-4 shadow-2xl md:p-6"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                className="absolute right-4 top-4 z-10 h-11 w-11 rounded-full bg-black/80 text-xl font-bold text-white"
              >
                ×
              </button>

              <div className="mb-4 pr-14">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
                  {activeProject.location}
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-gray-900">
                  {activeProject.title}
                </h3>
                <p className="mt-2 text-gray-600">
                  Ảnh {activeImageIndex + 1} / {activeProject.images.length}
                </p>
              </div>

              <div className="relative">
                <Image
                  src={activeProject.images[activeImageIndex]}
                  alt={`${activeProject.title} - ảnh ${activeImageIndex + 1}`}
                  className="max-h-[70vh] w-full rounded-2xl object-contain bg-gray-100"
                  width={1400}
                  height={1000}
                />

                {activeProject.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPreviousImage}
                      className="absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-black/75 text-2xl text-white"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={showNextImage}
                      className="absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-black/75 text-2xl text-white"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              <div className="mt-4 grid max-h-44 grid-cols-4 gap-3 overflow-y-auto md:grid-cols-6">
                {activeProject.images.map((image, imageIndex) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImageIndex(imageIndex)}
                    className={`overflow-hidden rounded-xl border-2 ${
                      imageIndex === activeImageIndex
                        ? "border-blue-600"
                        : "border-transparent"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${activeProject.title} - thumbnail ${imageIndex + 1}`}
                      className="h-20 w-full object-cover"
                      width={180}
                      height={120}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
