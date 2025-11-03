import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { onCheckValidUser } from 'redux/actions/Auth';
import { usePreRender } from '../PreRenderProvider';
interface ValidUserProviderProps {
  children: ReactNode;
}

interface ValidUserContextProps {
  validUserLoading: boolean;
  isValidUser: boolean;
}
const ValidUserContext = createContext<ValidUserContextProps>({
  validUserLoading: true,
  isValidUser: false,
});

export const useValidUser = () => useContext(ValidUserContext);

interface ValidUserActionsProps {
  loginCRM: () => void;
  logoutCRM: () => void;
}

const ValidUserActionsContext = createContext<ValidUserActionsProps>({
  loginCRM: () => {},
  logoutCRM: () => {},
});

export const useValidUserActions = () => useContext(ValidUserActionsContext);

const ValidUserProvider: React.FC<ValidUserProviderProps> = ({ children }) => {
  const { isPreLoading, currentUser } = usePreRender();
  const [isValidUser, setIsValidUser] = useState(false);
  const [validUserLoading, setValidUserLoading] = useState(true);

  useEffect(() => {
    const handleCheckValidUser = async () => {
      if (isPreLoading) {
        return;
      }
      if (!currentUser) {
        setValidUserLoading(false);
        return;
      }
      setValidUserLoading(true);
      const res = await onCheckValidUser();
      setIsValidUser(res);
      setValidUserLoading(false);
    };
    handleCheckValidUser();
  }, [isPreLoading]);

  return (
    <ValidUserContext.Provider value={{ isValidUser, validUserLoading }}>
      <ValidUserActionsContext.Provider value={null}>
        {children}
      </ValidUserActionsContext.Provider>
    </ValidUserContext.Provider>
  );
};

export default ValidUserProvider;
