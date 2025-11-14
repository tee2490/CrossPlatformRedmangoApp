import { StyleSheet } from "react-native";
import { COLORS, SIZES } from "../../common"
import { IOS } from "../../common/SD";

const styles = StyleSheet.create({
    container:{
        alignItems: "center",
        paddingLeft: SIZES.small/2,
        backgroundColor: COLORS.white
    },
    separator: {
        height: 16
    }
   
})

export default styles;