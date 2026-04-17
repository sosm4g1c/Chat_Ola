import Banner from '@components/Banner/Banner';
import styles from './styles.module.scss';

function MainContent() {
    const { containerMainContent } = styles;
    return (
        <div className={containerMainContent}>
            <Banner />
        </div>
    );
}

export default MainContent;
