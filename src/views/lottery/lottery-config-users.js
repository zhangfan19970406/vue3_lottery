import lotteryConfigUsersRawJson from './lottery-config-users-raw_40.json';
import { manSvg, womanSvg } from './avatar';
const cardUserList = lotteryConfigUsersRawJson;

/* 
    面板：人员展示个数
*/
let row = 1;
let col = 1;
const colCount = 10; //每行多少个
cardUserList.forEach((item, i) => {
    // 每行结束 另起一行
    item.index = i;
    if (col > colCount) {
        col = 1;
        row++;
    }
    item.row = row;
    item.col = col;
    col++;

    if (item.sex == 'male') {
        // 男性 avatar
        item.avatar = manSvg;
    } else {
        item.avatar = womanSvg;
    }
});
console.log('【人员】：', cardUserList);
export { colCount };
export const rowCount = row;
export const cardList = cardUserList;
