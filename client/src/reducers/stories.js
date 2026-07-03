const storyReducer = (state = [], action) => {
    switch (action.type) {
        case "FETCH_ALL_STORIES":
            return action.payload;
        case "CREATE_STORY":
            return [...state, action.payload];
        /// update the story that matches the id
        case "UPDATE_STORY":
            return state.map(story => story._id === action.payload._id ? action.payload : story);
        /// delete the story that matches the id
        case "DELETE_STORY":
            return state.filter(story => story._id !== action.payload);
        default:
            return state;
    }
};

export default storyReducer;