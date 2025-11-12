import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { GiNoodles } from "react-icons/gi";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { PiHamburgerBold } from "react-icons/pi";




 const Categories = [
    {
        id: 1,
        name: "All",
        image:<TiThSmallOutline size={50} />
    },
      {
        id: 2,
        name: "Breakfast",
        image:<MdOutlineFreeBreakfast size={50} />
    },
      {
        id: 3,
        name: "Soups",
        image:<LuSoup size={50} />
    },
      {
        id: 4,
        name: "Pasta",
        image:<GiNoodles size={50} />
    },
      {
        id: 5,
        name: "Main-course",
        image:<MdOutlineFoodBank size={50} />
    },
      {
        id: 6,
        name: "Pizza",
        image:<GiFullPizza size={50} />
    },
      {
        id: 7,
        name: "Burger",
        image:<PiHamburgerBold size={50} />
    },
]

export default Categories;