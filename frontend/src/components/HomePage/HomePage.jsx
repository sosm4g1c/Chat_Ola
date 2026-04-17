import styles from './styles.module.scss';
import starBg from '@icons/svgs/starBg.svg';
import line from '@icons/svgs/line.svg';
import Header from '@components/Header/Header';
import MainContent from '@components/MainContent/MainContent';
function HomePage() {
    const { container, bgStar, bgLine } = styles;
    return (
        <div className={container}>
            <Header />
            <img src={starBg} width={1280} height={650} className={bgStar} />
            <img src={line} width={1523} height={451} className={bgLine} />
            <MainContent />
        </div>
    );
}

export default HomePage;
