import { useCallback, useEffect, useRef, useState } from "react";
import { useChatViewModelContext } from "../provider/context/ChatContext";

const BottomComponent = () => {
  const viewModel = useChatViewModelContext();

  const [inputState, setInputState] = useState("");
  const [loading, setLoading] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const queryCallback = useCallback(() => {
    viewModel.setQuery(inputState);
    viewModel.setLoading(true);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, [inputState, viewModel]);

  useEffect(() => {
    const loadingStream = viewModel
      .isLoading()
      .subscribe((loading) => setLoading(loading));
    return () => {
      loadingStream.unsubscribe();
    };
  }, [viewModel]);

  return (
    <div className="absolute bottom-0 left-0 right-0 p-2  ">
      <label className=" input input-sm w-full items-center bg-blue-50 text-gray-700">
        <input
          ref={inputRef}
          type="text"
          placeholder="Type your question here..."
          className="grow"
          onChange={(e) => setInputState(e.target.value)}
        />
        <div className="absolute right-0 btn btn-circle  h-6 w-6 bg-green-700 border-0 hover:bg-green-600 mr-2">
          {loading ? (
            <span className="loading loading-ring loading-md"></span>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className="size-3 -rotate-45 text-green-300"
              onClick={queryCallback}
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
              />
            </svg>
          )}
        </div>
      </label>
    </div>
  );
};

export default BottomComponent;
