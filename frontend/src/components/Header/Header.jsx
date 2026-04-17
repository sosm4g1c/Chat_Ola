import MainLayout from '@components/MainLayout/MainLayout';
import Menu from '@components/Header/Menu/Menu';
import logoDarkmode from '@icons/imgs/logo-darkmode.png';
import styles from './styles.module.scss';
import searchIcon from '@icons/svgs/searchIcon.svg';
function Header() {
    const {
        container,
        centerContainer,
        rightContainer,
        searchIconWrap,
        buttonContainer,
        loginButton
    } = styles;
    return (
        <>
            <MainLayout>
                <div className={container}>
                    {/* Left Header  */}
                    <div className='logoContainer'>
                        <a href='/'>
                            <img
                                src={logoDarkmode}
                                alt='Logo'
                                width={151}
                                height={35}
                            />
                        </a>
                    </div>
                    {/* Center Header  */}
                    <div className={centerContainer}>
                        <Menu />
                    </div>
                    {/* Right Header  */}
                    <div className={rightContainer}>
                        <a href='/' className={searchIconWrap}>
                            <img
                                src={searchIcon}
                                alt=''
                                width={20}
                                height={20}
                            />
                        </a>

                        <div className={buttonContainer}>
                            <a href='/' className={loginButton}>
                                Login
                            </a>
                        </div>
                    </div>
                </div>
            </MainLayout>
        </>
    );
}

export default Header;
