import React, { useCallback, useEffect, useState } from "react";
import HeaderComponent from "../components/HeaderComponent";

import MainPageLayout from "./MainPage";
import { useNavigate } from "react-router-dom";
import { useChatViewModelContext } from "../provider/context/ChatContext";
import type { ChatSessionQuery } from "../viewmodel/ChatQueryState";
import SearchWidget from "../components/widgets/SearchWidget";

const ChatsPage = () => {
  const viewModel = useChatViewModelContext();
  const [sessData, setSessData] = useState<ChatSessionQuery[]>(
    viewModel.getSessionQueryListValue()
  );
  const [sessListLoad, setSessListload] = useState(
    viewModel.getChaSessionQueryListLoadValue()
  );

  const [searchCriteria, setSearchCriteria] = useState<string>("");
  const navigate = useNavigate();

  const searchCallback = useCallback(
    (criteria: React.ChangeEvent<HTMLInputElement>) => {
      const filtered = viewModel.filterSessionQueryList(criteria.target.value);
      setSessData(filtered);
      setSearchCriteria(criteria.target.value);
    },
    [viewModel]
  );
  useEffect(() => {
    const sessioList = viewModel.getChatSessionQueryList().subscribe((data) => {
      console.log(data);
      setSessData(data);
    });
    const sessLoading = viewModel
      .getChatSessionQueryListLoad()
      .subscribe((isloading) => {
        setSessListload(isloading);
      });
    return () => {
      sessioList.unsubscribe();
      sessLoading.unsubscribe();
    };
  }, [viewModel, sessListLoad]);

  return (
    <MainPageLayout>
      <HeaderComponent />
      <div className="absolute top-10 left-0 right-0 text-black m-4 ">
        <SearchWidget
          searchCriteria={searchCriteria}
          onSearchChange={searchCallback}
        />
        {!sessListLoad ? (
          <ul className="list bg-transparent rounded-box shadow-md">
            <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
              Chat History
            </li>
            {sessData.map((data) => {
              return (
                <li
                  key={data.id}
                  className="list-row cursor-pointer hover:bg-green-50"
                  onClick={() => navigate(`/${data.id}`)}
                >
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6 text-gray-500  hover:text-green-800"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
                      />
                    </svg>
                  </div>
                  <div className="text-gray-500 text-sm  hover:text-green-800">
                    {data.title}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <span className="loading loading-dots loading-sm"></span>
        )}
      </div>
    </MainPageLayout>
  );
};

export default ChatsPage;
