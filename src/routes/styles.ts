import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: '#005ba1',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 3,
    height: 52,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 19,
  },
  drawer: {
    backgroundColor: '#fff',
    width: 280,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
  drawerHeader: {
    padding: 20,
    alignItems: 'center',
  },
  logo: {
    fontSize: 20,
    color: '#005ba1',
    fontWeight: 600,
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#005ba1',
  },
  drawerLabel: {
    marginLeft: -20,
    fontSize: 15,
  },
  drawerItem: {
    height: 30,
    minHeight: 30,
    paddingVertical: 0,
  },
  drawerLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  iconSpacing: {
    width: 8,
  },
  drawerLabelText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#005ba1'
  },
  headerLeft: {
    marginLeft: 15,
  },
  customDrawerItem: {
    height: 44,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  versionContainer: {
    marginTop: 'auto',
    padding: 16,
    alignItems: 'center',
  },
  versionText: {
    fontSize: 14,
    color: '#000',
  },
  welcomeText: {
    marginTop: 6,
    fontSize: 16,
    color: '#000',
  },
  headerRight: {
    marginRight: 16,
  },

}); 