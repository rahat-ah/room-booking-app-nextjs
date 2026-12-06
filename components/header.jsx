import NavBar from '@/components/navBar'
import SearchBar from '@/components/searchBar'


function Header() {
  return (
    <>
      <header className="fixed w-screen flex flex-col items-center justify-center mt-1 z-50">
        <NavBar />
        <SearchBar />
      </header>
    </>
  );
}

export default Header;
