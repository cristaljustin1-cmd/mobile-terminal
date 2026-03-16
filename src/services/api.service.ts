import axios from 'axios';

interface PageRequest {
  currentPage: number;
  rowCount: number;
}

interface ApiRequest {
  page: PageRequest;
  payload: any;
}

export interface WhitelistItem {
  dataSync_ID: number;
  card_Serial: string;
  iD_Number: string;
  expiry_Date: string;
  dS_Action: 'A' | 'U' | 'D';
  error: string | null;
}

export interface FormattedLog {
  fld_msg: string;
}

export interface ApiResponse {
  responseCode: string;
  responseMessage: string;
  responseCount: number;
  responseData: any[];
}

const apiService = {
  getWhitelistUpdate: (server: string, terminalCode: string) => {
    const url = `${server}/api/whitelist/getWhitelistUpdate`;
    const body: ApiRequest = {
      page: { currentPage: 0, rowCount: 0 },
      payload: { terminalCode },
    };
    return axios.post<ApiResponse>(url, body);
  },

  deleteSyncedWhitelist: (server: string, terminalCode: string, whitelistIds: string) => {
    const url = `${server}/api/whitelist/deleteSyncedWhitelist`;
    const body: ApiRequest = {
      page: { currentPage: 0, rowCount: 0 },
      payload: { whitelistIds, terminalCode },
    };
    return axios.post<ApiResponse>(url, body);
  },

  uploadOfflineLogs: (server: string, port: string, logs: FormattedLog[]) => {
    const url = `${server}/api/logs/uploadOfflineLogs`;
    const body = {
      page: { currentPage: 0, rowCount: 0 },
      payload: { logs },
    };
    return axios.post<ApiResponse>(url, body);
  },
};

export default apiService;