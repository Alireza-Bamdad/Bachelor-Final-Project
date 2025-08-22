const Footer = () => {
  return (
    <footer className="bg-gray-500 text-white py-10">
      <div className="container mx-auto px-4">
        {/* بخش header */}
        <div className="flex flex-col md:flex-row items-center md:justify-between mb-8">
          <div className="flex space-x-4 mb-4 md:mb-0">
            <a href="#">
              <img className="w-6 h-6" src="/images/instagram-brands-solid-full.svg" alt="Instagram" />
            </a>
            <a href="#">
              <img className="w-6 h-6" src="/images/whatsapp-brands-solid-full.svg" alt="WhatsApp" />
            </a>
            <a href="#">
              <img className="w-6 h-6" src="/images/phone-solid-full.svg" alt="Phone" />
            </a>
          </div>
          <h5 className="text-lg font-semibold">با ما در ارتباط باشید</h5>
        </div>

        {/* بخش اطلاعات تماس */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h5 className="text-md font-semibold mb-2">تماس با ما :</h5>
            <p className="text-sm mb-2">
              جهت مشاوره و اطلاع از قیمت انواع شمع خودرو با ما تماس بگیرید. فروش عمده و خرده همراه با تضمین قیمت و اصالت کالا.
            </p>
            <p className="text-sm">تلفن: 09393336533</p>
          </div>

          <div>
            <h5 className="text-md font-semibold mb-2">آدرس فروشگاه :</h5>
            <p className="text-sm">
              شیراز، مطهری جنوبی، نبش کوچه گلشن 14، فروشگاه یدک شمع
            </p>
          </div>

          <div>
            <h5 className="text-md font-semibold mb-2">درباره ما :</h5>
            <p className="text-sm">
              واردکننده انواع قطعات مصرفی خودرو با تمرکز ویژه روی شمع
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
