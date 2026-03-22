import {createContext} from 'react'

const SearchMoviesContext = createContext({
  searchResponses: {},
  onTriggerSearchingQuery: () => {},
})

export default SearchMoviesContext
