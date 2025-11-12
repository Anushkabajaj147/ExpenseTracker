import { StyleSheet } from "react-native";
import Fonts from "../../assets/styles/fonts";
import Colors from "../../assets/styles/colors";

const Styles = StyleSheet.create({
  alignScrollView: {
    paddingVertical: '5%'
  },
  headingContainer: {
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  color: {
    backgroundColor: Colors.white,
    width: '100%',
    flex: 1
  },
  bottomTab: {
    width: '100%',
    position: 'absolute',
    bottom: 0
  },
  heading: {
    textAlign: 'center',
    fontSize: 30,
    color: Colors.black,
    fontFamily: Fonts.poppinsBold
  },
  alignSubMain: {
    width: '100%',
    paddingHorizontal: "2%",
    flexDirection: 'row',
    justifyContent: 'space-between',
    display: 'flex'
  },
  searchInput: {
    height: 50,
    flex: 0.65,
    overflow: 'hidden'
  },
  filterContainer: {
    borderRadius: 10,
    flex: 0.30,
    height: 48,
    backgroundColor: Colors.blue,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center'
  },
  alignSearchCard1: {
    width: '50%',
    alignSelf: 'center',
  },

  alignSearchInput: {
    fontSize: 16,
    fontFamily: Fonts.poppinsRegular,
    color: Colors.black
  },
  searchIcon: {
    flex: 0.1
  },
  alignFilterTxt: {
    fontSize: 15,
    fontFamily: Fonts.poppinsRegular,
    color: Colors.white
  },
  alignFilterTxt1: {
    fontSize: 18,
    fontFamily: Fonts.poppinsRegular,
    color: Colors.white
  },
  alignFilterTxt3: {
    fontSize: 12,
    textAlign: 'left',
    fontFamily: Fonts.poppinsRegular,
    color: Colors.white
  },
  alignFilterTxt2: {
    fontSize: 18,
    fontFamily: Fonts.poppinsMedium,
    color: Colors.white
  },

  searchItems: {
    marginVertical: '2%',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '100%',
    paddingVertical: '1%',
    backgroundColor: Colors.blue
  },
  alignTxtInput: {
    flex: 0.9,
    height: 50,
  },
  searchItemContent: {
    paddingVertical: '0.5%',
    alignItems: 'center',
    flex: 0.5
  },
  listngContent: {

    // paddingHorizontal: '5%',
    paddingVertical: '2%',
    // alignItems:"center",
    // justifyContent:'center',
  },
  listingItem: {
    flex: 1,
    padding: '2%',
    marginHorizontal: '3%',
    marginVertical: '2%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    borderRadius: 10,
    backgroundColor: Colors.grey
  },
  itemCard: {
    flex: 0.5,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    flexDirection: "row"
  },
  itemCard2: {
    flex: 0.5,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  imageSize: {
    width: '100%',
    height: 50,
    borderRadius: 50
  },
  fixedAlign: {
    flex: 0.5,
    borderWidth: 1
  },
  alignCardTxt: {
    textAlign: 'left',
    color: Colors.black
  },
  alignCardTxt2: {
    fontSize: 22,
    fontFamily: Fonts.poppinsRegular,
    color: Colors.black
  },
  alignCardTxt3: {
    textAlign: 'center',
    fontSize: 16,
    fontFamily: Fonts.poppinsRegular,
    color: Colors.black
  },
  cardCategoryContainer: {
    backgroundColor: Colors.blue,
    justifyContent: "center",
    height: 30,
    width: '50%',
    alignItems: 'center',
    borderRadius: 5,
  },
  alignExpense: {
    width: '100%',
    paddingHorizontal: '2%',
    alignItems: 'flex-end',
    justifyContent: 'center'
  },
  modalMain: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.5)'
  },
  modalCard: {
    width: '100%',
    padding: '5%',
    borderColor: Colors.grey,
    elevation: 10,
    borderRadius: 10,
    backgroundColor: Colors.white
  },
  aligncrdContent1: {
    width: '100%',
    justifyContent: "center",
    flexDirection: 'row'
  },
  profileHeading: {
    flex: 0.8,
    justifyContent: "center",
    alignItems: 'flex-start',
  },
  alignRelationModal: {
    width: '100%',
    justifyContent: "center",
    alignItems: 'flex-start',
  },
  addProfileTxt: {
    fontSize: 16,
    color: Colors.black
  },
  removeBtn: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'flex-end'
  },
  alignBtn: {
    width: '100%',
    height: 40,
    marginVertical: '3%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  alignTxt: {
    fontSize: 16,
    fontFamily: Fonts.poppinsRegular,
  },
  line: {
    marginVertical: "4%",
    borderWidth: 0.2,
    color: Colors.grey,
    width: '100%'
  },
  modaldates: {
    display: "flex",
    width: '100%',
  },
  modalContainerStyle: {
    paddingVertical: '1%'
  },
  eachDate: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eachDateSections: {
    flex: 0.8,
    justifyContent: 'center'
  },
  eachDateSections2: {
    flex: 0.2,
    alignItems: 'center'
  },
  bouncyCheckBox: {
    width: 15,
    height: 15,
    borderRadius: 100
  },
  alignModalBtn: {
    paddingVertical: '5%',
    width: '100%'
  },
  inputContainer: {
    width: '100%',
    height: 50,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  textAlign: {
    fontSize: 12,
    color: Colors.black,
    fontFamily: Fonts.poppinsRegular
  },
  alignButtonModal: {
    width: '100%',
    paddingVertical: '5%'
  },
  alginListedInfo: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  alignCard: {
    width: '100%',
    paddingVertical: '2%'
  },
  inputInlineContainer: {
    height: 50,
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.darkGrey,
    backgroundColor: Colors.white
  },
  spacing: {
    width: '100%',
    paddingVertical: '8%'
  },
  mainView: {
    width: '100%',
    flex: 1,
    backgroundColor: Colors.white,
  },
  subMainView: {
    alignItems: 'center',
    width: '100%'
  },
  alignImage: {
    height: 150,
    width: 150
  },
  alignEmptyList: {
    fontSize: 18,
    fontFamily: Fonts.poppinsRegular,
    color: Colors.black
  },
  listingContainer: {
    width: '100%'
  },
  aligneachSection: {
    width: '100%'
  },
  alignFooterContainer: {
    flex: 1,
    paddingVertical: '2%',
    margin: '2%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white
  },
  alignBtnStyling: {
    borderColor: Colors.blue,
    borderWidth: 1,
    backgroundColor: Colors.white
  }
  // alignFooterBtn: {
  //   borderRadius:8,
  //   paddingVertical: '2%',
  //   paddingHorizontal: '2%',
  //   backgroundColor:Colors.disableColor,
  //   elevation:2
  // },
  // alignFooterTxt: {
  //   fontSize: 12,
  //   color: Colors.black,
  //   fontFamily: Fonts.poppinsRegular,
  //   textAlign: 'center'
  // }

});

export default Styles;