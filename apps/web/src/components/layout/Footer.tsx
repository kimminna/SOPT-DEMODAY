import Image from "next/image";
import soptLogo from "@repo/sds/assets/footer/sopt-logo.svg";

export const Footer = () => {
  return (
    <footer className="w-full bg-[#181922] pb-[60px] pt-[30px]">
      <div className="flex flex-col gap-5 px-10 pb-10 pt-8">
        <Image src={soptLogo} alt="SOPT" width={58} height={20} />
        <div className="flex flex-col gap-2">
          <p className="sds-type-body-l-14-en text-(--sds-color-web-white)">
            39th SOPT APPJAM DEMODAY : PLAYBACK
          </p>
          <div className="text-[12px] font-normal leading-[1.5] tracking-[-0.02em] text-(--sds-color-web-gray300)">
            <p>SOPT (솝트, 대학생 연합 IT 벤처 창업 동아리)</p>
            <p>Copyright © 2026 SOPT. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
