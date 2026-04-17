import { menuData } from './constants';
import styles from '../styles.module.scss';

function Menu() {
    const { containerMenu, menuItem, menuContent } = styles;
    return (
        <ul className={containerMenu}>
            {menuData.map((item, index) => {
                return (
                    <li key={index} className={menuItem}>
                        <a href={item.href} className={menuContent} >
                            {item.content}
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}

export default Menu;
