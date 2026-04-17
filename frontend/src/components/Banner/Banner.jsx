import styles from './styles.module.scss';
import MainLayout from '@components/MainLayout/MainLayout';
import chatIcon from '@icons/svgs/chatIcon.svg';
import videoIcon from '@icons/svgs/videoIcon.svg';
import manbanner from '@icons/imgs/manbanner.png';
import womanbanner from '@icons/imgs/womanbanner.png';
import womanleftbanner from '@icons/imgs/womanleftbanner.png';
import womanrightbanner from '@icons/imgs/womanrightbanner.png';

function Banner() {
    const {
        containerBanner,
        leftBanner,
        bannerTitle,
        bannerDesc,
        containerSelectButton,
        textChatSelect,
        textChatContent,
        videoChatSelect,
        textVideoContent,
        rightBanner,
        containerRightContent,
        mainContentWrapper,
        topImageBanner,
        recordBannerIcon,
        bottomImageBanner,
        imgLeftBanner,
        imgRightBanner,
        countryFilterWrapper,
        userMessageWrapper,
        startNotifyWrapper
    } = styles;
    return (
        <MainLayout>
            <div className={containerBanner}>
                {/* Left Banner  */}
                <div className={leftBanner}>
                    <h1 className={bannerTitle}>
                        Talk to strangers,
                        <br />
                        Make friends!
                    </h1>
                    <p className={bannerDesc}>
                        Experience a random chat alternative to find friends,
                        connect with people, and chat with strangers from all
                        over the world!
                    </p>
                    <div className={containerSelectButton}>
                        <a href='/' className={textChatSelect}>
                            <span className={textChatContent}>
                                <img src={chatIcon} width={22} height={28} />
                                Text Chat
                            </span>
                        </a>
                        <a href='/' className={videoChatSelect}>
                            <span className={textVideoContent}>
                                <img src={videoIcon} width={24} height={28} />
                                Video Chat
                            </span>
                        </a>
                    </div>
                </div>
                {/* Right Banner  */}
                <div className={rightBanner}>
                    <div className={containerRightContent}>
                        {/* Main content */}
                        <div className={mainContentWrapper}>
                            <img
                                src={womanbanner}
                                alt=''
                                width={336}
                                height={224}
                                className={topImageBanner}
                            />

                            <img
                                src={manbanner}
                                alt=''
                                width={234}
                                height={270}
                                className={bottomImageBanner}
                            />
                           
                             <img
                                src={womanleftbanner}
                                alt=''
                                width={213}
                                height={320}
                                className={imgLeftBanner}
                            /> 
                           <img
                                src={womanrightbanner}
                                alt=''
                                width={171}
                                height={256}
                                className={imgRightBanner}
                            /> 

                             <div className={recordBannerIcon}>
                                <img
                                    src={chatIcon}
                                    alt=''
                                    width={22}
                                    height={28}
                                />
                            </div>
                        </div>
                        {/* Country Filter  */}
                        <div className={countryFilterWrapper}></div>
                        {/* Country Filter  */}
                        <div className={countryFilterWrapper}></div>
                        {/* User Message */}
                        <div className={userMessageWrapper}></div>
                        {/* Start Notify */}
                        <div className={startNotifyWrapper}></div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

export default Banner;
