const ICHIRAN_DATA = [
    { dia:1, type:'', hei:{ okibo:'4:25', shukkin:'5:55', tochaku:'6:25', start:'6:57', taikin:'16:30', rosen:'イオン・都', kitan:'17:00' },
                             doy:{ okibo:'4:00', shukkin:'5:30', tochaku:'6:00', start:'6:34', taikin:'14:20', rosen:'イオン', kitan:'14:50' }, nch:{ okibo:'4:00', shukkin:'5:30', tochaku:'6:00', start:'6:34', taikin:'14:20', rosen:'イオン', kitan:'14:50' } },
    { dia:2, type:'中間', hei:{ okibo:'3:55', shukkin:'5:25', tochaku:'5:55', start:'6:25', taikin:'9:07', rosen:'シャープ', kitan:'9:40',
                                   okibo2:'13:35', shukkin2:'15:05', tochaku2:'15:35', start2:'16:05', taikin2:'21:01', rosen2:'シャープ', kitan2:'21:35' },
                             doy:{ okibo:'6:20', shukkin:'7:50', tochaku:'8:20', start:'8:50', taikin:'19:43', rosen:'西大寺', kitan:'20:15' }, nch:{ okibo:'6:20', shukkin:'7:50', tochaku:'8:20', start:'8:50', taikin:'19:43', rosen:'西大寺', kitan:'20:15' } },
    { dia:3, type:'', hei:{ okibo:'4:25', shukkin:'5:55', tochaku:'6:25', start:'6:57', taikin:'19:14', rosen:'ｲｵﾝ・ｼｬｰﾌﾟ', kitan:'19:45' },
                             doy:{ okibo:'6:15', shukkin:'7:45', tochaku:'8:15', start:'8:49', taikin:'16:08', rosen:'イオン', kitan:'16:40' }, nch:{ okibo:'6:15', shukkin:'7:45', tochaku:'8:15', start:'8:49', taikin:'16:08', rosen:'イオン', kitan:'16:40' } },
    { dia:4, type:'', hei:{ okibo:'3:45', shukkin:'5:15', tochaku:'5:45', start:'6:19', taikin:'14:09', rosen:'シャープ', kitan:'14:40' },
                             doy:{ okibo:'2:35', shukkin:'4:05', tochaku:'4:35', start:'5:07', taikin:'10:53', rosen:'天理', kitan:'11:25' }, nch:{ okibo:'2:35', shukkin:'4:05', tochaku:'4:35', start:'5:07', taikin:'10:53', rosen:'天理', kitan:'11:25' } },
    { dia:5, type:'公休', hei:null, doy:null, nch:null },
    { dia:6, type:'予備', hei:{ yobi: true },
                             doy:{ yobi: true }, nch:{ yobi: true } },
    { dia:7, type:'', hei:{ okibo:'4:30', shukkin:'6:00', tochaku:'6:30', start:'7:00', taikin:'19:37', rosen:'シャープ', kitan:'20:10' },
                             doy:{ okibo:'6:50', shukkin:'8:20', tochaku:'8:50', start:'9:20', taikin:'19:43', rosen:'シャープ', kitan:'20:15' }, nch:{ okibo:'6:50', shukkin:'8:20', tochaku:'8:50', start:'9:20', taikin:'19:43', rosen:'シャープ', kitan:'20:15' } },
    { dia:8, type:'', hei:{ okibo:'4:05', shukkin:'5:35', tochaku:'6:05', start:'6:38', taikin:'17:52', rosen:'西大寺', kitan:'18:25' },
                             doy:{ okibo:'5:10', shukkin:'6:40', tochaku:'7:10', start:'7:42', taikin:'16:50', rosen:'西大寺', kitan:'17:20' }, nch:{ okibo:'5:10', shukkin:'6:40', tochaku:'7:10', start:'7:42', taikin:'16:50', rosen:'西大寺', kitan:'17:20' } },
    { dia:9, type:'手入', hei:{ okibo:'2:45', shukkin:'4:15', tochaku:'4:45', start:'5:19', taikin:'11:47', rosen:'天理', kitan:'12:20' },
                             doy:{ okibo:'2:45', shukkin:'4:15', tochaku:'4:45', start:'5:17', taikin:'11:22', rosen:'西大寺', kitan:'11:55' }, nch:{ okibo:'2:45', shukkin:'4:15', tochaku:'4:45', start:'5:17', taikin:'11:22', rosen:'西大寺', kitan:'11:55' } },
    { dia:10, type:'公休', hei:null, doy:null, nch:null },
    { dia:11, type:'', hei:{ okibo:'2:45', shukkin:'4:15', tochaku:'4:45', start:'5:16', taikin:'14:34', rosen:'西大寺', kitan:'15:05' },
                             doy:{ type:'公休', label:'土日休' }, nch:{ type:'公休', label:'土日休' } },
    { dia:12, type:'中間', hei:{ okibo:'4:35', shukkin:'6:05', tochaku:'6:35', start:'7:05', taikin:'10:56', rosen:'山村', kitan:'11:30',
                                   okibo2:'14:35', shukkin2:'16:05', tochaku2:'16:35', start2:'17:05', taikin2:'21:59', rosen2:'シャープ', kitan2:'22:30' },
                             doy:{ okibo:'6:50', shukkin:'8:20', tochaku:'8:50', start:'9:22', taikin:'18:40', rosen:'イオン', kitan:'19:10' }, nch:{ okibo:'6:50', shukkin:'8:20', tochaku:'8:50', start:'9:22', taikin:'18:40', rosen:'イオン', kitan:'19:10' } },
    { dia:13, type:'', hei:{ okibo:'9:55', shukkin:'11:25', tochaku:'11:55', start:'12:29', taikin:'22:06', rosen:'イオン', kitan:'22:40' },
                             doy:{ okibo:'9:50', shukkin:'11:20', tochaku:'11:50', start:'12:22', taikin:'22:05', rosen:'イオン', kitan:'22:35' }, nch:{ okibo:'9:50', shukkin:'11:20', tochaku:'11:50', start:'12:22', taikin:'22:05', rosen:'イオン', kitan:'22:35' } },
    { dia:14, type:'', hei:{ okibo:'14:25', shukkin:'15:55', tochaku:'16:25', start:'16:58', taikin:'24:18', rosen:'シャープ', kitan:'24:50' },
                             doy:{ okibo:'11:30', shukkin:'13:00', tochaku:'13:30', start:'14:02', taikin:'23:04', rosen:'シャープ', kitan:'23:35' }, nch:{ okibo:'11:30', shukkin:'13:00', tochaku:'13:30', start:'14:02', taikin:'23:04', rosen:'シャープ', kitan:'23:35' } },
    { dia:15, type:'公休', hei:null, doy:null, nch:null },
    { dia:16, type:'公休', hei:null, doy:null, nch:null },
    { dia:17, type:'', hei:{ okibo:'4:25', shukkin:'5:55', tochaku:'6:25', start:'6:57', taikin:'18:38', rosen:'天理', kitan:'19:10' },
                             doy:{ okibo:'4:15', shukkin:'5:45', tochaku:'6:15', start:'6:48', taikin:'18:07', rosen:'天理', kitan:'18:40' }, nch:{ okibo:'4:15', shukkin:'5:45', tochaku:'6:15', start:'6:48', taikin:'18:07', rosen:'天理', kitan:'18:40' } },
    { dia:18, type:'', hei:{ okibo:'3:35', shukkin:'5:05', tochaku:'5:35', start:'6:09', taikin:'19:28', rosen:'阪奈', kitan:'20:00' },
                             doy:{ okibo:'5:25', shukkin:'6:55', tochaku:'7:25', start:'7:57', taikin:'19:30', rosen:'阪奈', kitan:'20:00' }, nch:{ okibo:'5:25', shukkin:'6:55', tochaku:'7:25', start:'7:57', taikin:'19:30', rosen:'阪奈', kitan:'20:00' } },
    { dia:19, type:'', hei:{ okibo:'4:25', shukkin:'5:55', tochaku:'6:25', start:'6:59', taikin:'19:05', rosen:'シャープ', kitan:'19:35' },
                             doy:{ okibo:'2:40', shukkin:'4:10', tochaku:'4:40', start:'5:13', taikin:'14:19', rosen:'シャープ', kitan:'14:50' }, nch:{ okibo:'2:40', shukkin:'4:10', tochaku:'4:40', start:'5:13', taikin:'14:19', rosen:'シャープ', kitan:'14:50' } },
    { dia:20, type:'', hei:{ okibo:'2:40', shukkin:'4:10', tochaku:'4:40', start:'5:14', taikin:'14:14', rosen:'西大寺', kitan:'14:45' },
                             doy:{ okibo:'2:25', shukkin:'3:55', tochaku:'4:25', start:'4:59', taikin:'11:49', rosen:'シャープ', kitan:'12:20' }, nch:{ okibo:'2:25', shukkin:'3:55', tochaku:'4:25', start:'4:59', taikin:'11:49', rosen:'シャープ', kitan:'12:20' } },
    { dia:21, type:'公休', hei:null, doy:null, nch:null },
    { dia:22, type:'中間', hei:{ okibo:'2:50', shukkin:'4:20', tochaku:'4:50', start:'5:21', taikin:'8:10', rosen:'シャープ', kitan:'8:40',
                                   okibo2:'11:00', shukkin2:'12:30', tochaku2:'13:00', start2:'13:30', taikin2:'19:51', rosen2:'シャープ', kitan2:'20:25' },
                             doy:{ type:'公休', label:'土日休' }, nch:{ type:'公休', label:'土日休' } },
    { dia:23, type:'', hei:{ okibo:'4:10', shukkin:'5:40', tochaku:'6:10', start:'6:41', taikin:'19:15', rosen:'阪奈', kitan:'19:45' },
                             doy:{ okibo:'6:25', shukkin:'7:55', tochaku:'8:25', start:'8:57', taikin:'19:15', rosen:'阪奈', kitan:'19:45' }, nch:{ okibo:'6:25', shukkin:'7:55', tochaku:'8:25', start:'8:57', taikin:'19:15', rosen:'阪奈', kitan:'19:45' } },
    { dia:24, type:'', hei:{ okibo:'4:10', shukkin:'5:40', tochaku:'6:10', start:'6:40', taikin:'16:06', rosen:'天理', kitan:'16:40' },
                             doy:{ okibo:'5:20', shukkin:'6:50', tochaku:'7:20', start:'7:52', taikin:'16:55', rosen:'イオン', kitan:'17:25' }, nch:{ okibo:'5:20', shukkin:'6:50', tochaku:'7:20', start:'7:52', taikin:'16:55', rosen:'イオン', kitan:'17:25' } },
    { dia:25, type:'手入', hei:{ okibo:'3:05', shukkin:'4:35', tochaku:'5:05', start:'5:38', taikin:'14:50', rosen:'天理', kitan:'15:25' },
                             doy:{ okibo:'3:25', shukkin:'4:55', tochaku:'5:25', start:'5:59', taikin:'14:40', rosen:'シャープ', kitan:'15:10' }, nch:{ okibo:'3:25', shukkin:'4:55', tochaku:'5:25', start:'5:59', taikin:'14:40', rosen:'シャープ', kitan:'15:10' } },
    { dia:26, type:'公休', hei:null, doy:null, nch:null },
    { dia:27, type:'中間', hei:{ okibo:'4:55', shukkin:'6:25', tochaku:'6:55', start:'7:25', taikin:'10:09', rosen:'シャープ', kitan:'10:40',
                                   okibo2:'14:00', shukkin2:'15:30', tochaku2:'16:00', start2:'16:30', taikin2:'21:41', rosen2:'天理', kitan2:'22:15' },
                             doy:{ type:'公休', label:'土日休' }, nch:{ type:'公休', label:'土日休' } },
    { dia:28, type:'', hei:{ okibo:'10:55', shukkin:'12:25', tochaku:'12:55', start:'13:28', taikin:'22:07', rosen:'西大寺', kitan:'22:40' },
                             doy:{ okibo:'10:45', shukkin:'12:15', tochaku:'12:45', start:'13:18', taikin:'20:43', rosen:'西大寺', kitan:'21:15' }, nch:{ okibo:'10:45', shukkin:'12:15', tochaku:'12:45', start:'13:18', taikin:'20:43', rosen:'西大寺', kitan:'21:15' } },
    { dia:29, type:'', hei:{ okibo:'15:00', shukkin:'16:30', tochaku:'17:00', start:'17:30', taikin:'24:41', rosen:'シャープ', kitan:'25:15' },
                             doy:{ okibo:'9:50', shukkin:'11:20', tochaku:'11:50', start:'12:20', taikin:'21:03', rosen:'シャープ', kitan:'21:35' }, nch:{ okibo:'9:50', shukkin:'11:20', tochaku:'11:50', start:'12:20', taikin:'21:03', rosen:'シャープ', kitan:'21:35' } },
    { dia:30, type:'', hei:{ okibo:'13:35', shukkin:'15:05', tochaku:'15:35', start:'16:08', taikin:'24:20', rosen:'天理', kitan:'24:55' },
                             doy:{ okibo:'13:55', shukkin:'15:25', tochaku:'15:55', start:'16:29', taikin:'24:19', rosen:'シャープ', kitan:'24:50' }, nch:{ okibo:'13:55', shukkin:'15:25', tochaku:'15:55', start:'16:29', taikin:'24:19', rosen:'シャープ', kitan:'24:50' } },
    { dia:31, type:'公休', hei:null, doy:null, nch:null },
    { dia:32, type:'公休', hei:null, doy:null, nch:null },
    { dia:33, type:'中間', hei:{ okibo:'4:05', shukkin:'5:35', tochaku:'6:05', start:'6:38', taikin:'10:44', rosen:'天理', kitan:'11:15',
                                   okibo2:'13:50', shukkin2:'15:20', tochaku2:'15:50', start2:'16:20', taikin2:'21:28', rosen2:'西大寺', kitan2:'22:00' },
                             doy:{ okibo:'7:25', shukkin:'8:55', tochaku:'9:25', start:'9:59', taikin:'20:41', rosen:'天理', kitan:'21:15' }, nch:{ okibo:'7:25', shukkin:'8:55', tochaku:'9:25', start:'9:59', taikin:'20:41', rosen:'天理', kitan:'21:15' } },
    { dia:34, type:'', hei:{ okibo:'14:05', shukkin:'15:35', tochaku:'16:05', start:'16:35', taikin:'22:41', rosen:'シャープ', kitan:'23:15' },
                             doy:{ okibo:'11:30', shukkin:'13:00', tochaku:'13:30', start:'14:03', taikin:'23:03', rosen:'イオン', kitan:'23:35' }, nch:{ okibo:'11:30', shukkin:'13:00', tochaku:'13:30', start:'14:03', taikin:'23:03', rosen:'イオン', kitan:'23:35' } },
    { dia:35, type:'', hei:{ okibo:'13:05', shukkin:'14:35', tochaku:'15:05', start:'15:37', taikin:'22:43', rosen:'天理', kitan:'23:15' },
                             doy:{ okibo:'13:20', shukkin:'14:50', tochaku:'15:20', start:'15:54', taikin:'22:08', rosen:'天理', kitan:'22:40' }, nch:{ okibo:'13:20', shukkin:'14:50', tochaku:'15:20', start:'15:54', taikin:'22:08', rosen:'天理', kitan:'22:40' } },
    { dia:36, type:'', hei:{ okibo:'8:10', shukkin:'9:40', tochaku:'10:10', start:'10:42', taikin:'19:20', rosen:'シャープ', kitan:'19:50' },
                             doy:{ okibo:'9:30', shukkin:'11:00', tochaku:'11:30', start:'12:02', taikin:'20:23', rosen:'シャープ', kitan:'20:55' }, nch:{ okibo:'9:30', shukkin:'11:00', tochaku:'11:30', start:'12:02', taikin:'20:23', rosen:'シャープ', kitan:'20:55' } },
    { dia:37, type:'公休', hei:null, doy:null, nch:null },
    { dia:38, type:'', hei:{ okibo:'4:15', shukkin:'5:45', tochaku:'6:15', start:'6:48', taikin:'19:26', rosen:'都・阪奈', kitan:'20:00',
                                   alt:'都跡なし', okibo2:'5:25', shukkin2:'6:55', tochaku2:'7:25', start2:'7:59', taikin2:'19:26', rosen2:'阪奈', kitan2:'20:00' },
                             doy:{ okibo:'5:55', shukkin:'7:25', tochaku:'7:55', start:'8:28', taikin:'18:59', rosen:'阪奈', kitan:'19:30' }, nch:{ okibo:'5:55', shukkin:'7:25', tochaku:'7:55', start:'8:28', taikin:'18:59', rosen:'阪奈', kitan:'19:30' } },
    { dia:39, type:'中間', hei:{ okibo:'4:35', shukkin:'6:05', tochaku:'6:35', start:'7:09', taikin:'10:22', rosen:'シャープ', kitan:'10:55',
                                   okibo2:'13:40', shukkin2:'15:10', tochaku2:'15:40', start2:'16:10', taikin2:'22:08', rosen2:'天理', kitan2:'22:40' },
                             doy:{ okibo:'7:05', shukkin:'8:35', tochaku:'9:05', start:'9:37', taikin:'20:24', rosen:'イオン', kitan:'20:55' }, nch:{ okibo:'7:05', shukkin:'8:35', tochaku:'9:05', start:'9:37', taikin:'20:24', rosen:'イオン', kitan:'20:55' } },
    { dia:40, type:'', hei:{ okibo:'10:35', shukkin:'12:05', tochaku:'12:35', start:'13:09', taikin:'22:58', rosen:'イオン', kitan:'23:30' },
                             doy:{ okibo:'11:20', shukkin:'12:50', tochaku:'13:20', start:'13:53', taikin:'21:24', rosen:'山村・天理', kitan:'21:55' }, nch:{ okibo:'11:20', shukkin:'12:50', tochaku:'13:20', start:'13:53', taikin:'21:24', rosen:'山村・天理', kitan:'21:55' } },
    { dia:41, type:'', hei:{ okibo:'11:10', shukkin:'12:40', tochaku:'13:10', start:'13:42', taikin:'22:29', rosen:'シャープ', kitan:'23:00' },
                             doy:{ okibo:'10:30', shukkin:'12:00', tochaku:'12:30', start:'13:02', taikin:'22:43', rosen:'シャープ', kitan:'23:15' }, nch:{ okibo:'10:30', shukkin:'12:00', tochaku:'12:30', start:'13:02', taikin:'22:43', rosen:'シャープ', kitan:'23:15' } },
    { dia:42, type:'公休', hei:null, doy:null, nch:null },
    { dia:43, type:'', hei:{ okibo:'13:00', shukkin:'14:30', tochaku:'15:00', start:'15:30', taikin:'22:18', rosen:'シャープ', kitan:'22:50' },
                             doy:{ type:'公休', label:'土日休' }, nch:{ type:'公休', label:'土日休' } },
    { dia:44, type:'', hei:{ okibo:'12:40', shukkin:'14:10', tochaku:'14:40', start:'15:12', taikin:'24:17', rosen:'イオン', kitan:'24:50' },
                             doy:{ okibo:'13:00', shukkin:'14:30', tochaku:'15:00', start:'15:32', taikin:'24:13', rosen:'イオン', kitan:'24:45' }, nch:{ okibo:'13:00', shukkin:'14:30', tochaku:'15:00', start:'15:32', taikin:'24:13', rosen:'イオン', kitan:'24:45' } },
    { dia:45, type:'', hei:{ okibo:'14:50', shukkin:'16:20', tochaku:'16:50', start:'17:24', taikin:'24:23', rosen:'天理', kitan:'24:55' },
                             doy:{ okibo:'14:50', shukkin:'16:20', tochaku:'16:50', start:'17:20', taikin:'23:34', rosen:'天理', kitan:'24:05' }, nch:{ okibo:'14:50', shukkin:'16:20', tochaku:'16:50', start:'17:20', taikin:'23:34', rosen:'天理', kitan:'24:05' } },
    { dia:46, type:'', hei:{ okibo:'13:10', shukkin:'14:40', tochaku:'15:10', start:'15:44', taikin:'23:52', rosen:'西大寺', kitan:'24:25' },
                             doy:{ okibo:'13:10', shukkin:'14:40', tochaku:'15:10', start:'15:44', taikin:'22:32', rosen:'西大寺', kitan:'23:05' }, nch:{ okibo:'13:10', shukkin:'14:40', tochaku:'15:10', start:'15:44', taikin:'22:32', rosen:'西大寺', kitan:'23:05' } },
    { dia:47, type:'公休', hei:null, doy:null, nch:null },
    { dia:48, type:'公休', hei:null, doy:null, nch:null },
    { dia:49, type:'中間', hei:{ okibo:'3:35', shukkin:'5:05', tochaku:'5:35', start:'6:09', taikin:'9:01', rosen:'シャープ', kitan:'9:35',
                                   okibo2:'14:00', shukkin2:'15:30', tochaku2:'16:00', start2:'16:32', taikin2:'19:54', rosen2:'シャープ', kitan2:'20:25' },
                             doy:{ okibo:'2:40', shukkin:'4:10', tochaku:'4:40', start:'5:10', taikin:'13:35', rosen:'シャープ', kitan:'14:05' }, nch:{ okibo:'2:40', shukkin:'4:10', tochaku:'4:40', start:'5:10', taikin:'13:35', rosen:'シャープ', kitan:'14:05' } },
    { dia:50, type:'', hei:{ okibo:'5:05', shukkin:'6:35', tochaku:'7:05', start:'7:36', taikin:'18:45', rosen:'阪奈', kitan:'19:15' },
                             doy:{ okibo:'5:55', shukkin:'7:25', tochaku:'7:55', start:'8:27', taikin:'18:45', rosen:'阪奈', kitan:'19:15' }, nch:{ okibo:'5:55', shukkin:'7:25', tochaku:'7:55', start:'8:27', taikin:'18:45', rosen:'阪奈', kitan:'19:15' } },
    { dia:51, type:'', hei:{ okibo:'3:55', shukkin:'5:25', tochaku:'5:55', start:'6:26', taikin:'19:42', rosen:'天理', kitan:'20:15' },
                             doy:{ okibo:'3:50', shukkin:'5:20', tochaku:'5:50', start:'6:21', taikin:'18:25', rosen:'天理', kitan:'18:55' }, nch:{ okibo:'3:50', shukkin:'5:20', tochaku:'5:50', start:'6:21', taikin:'18:25', rosen:'天理', kitan:'18:55' } },
    { dia:52, type:'', hei:{ okibo:'3:05', shukkin:'4:35', tochaku:'5:05', start:'5:38', taikin:'16:20', rosen:'山村', kitan:'16:50' },
                             doy:{ okibo:'2:40', shukkin:'4:10', tochaku:'4:40', start:'5:11', taikin:'13:29', rosen:'山村', kitan:'14:00' }, nch:{ okibo:'2:40', shukkin:'4:10', tochaku:'4:40', start:'5:11', taikin:'13:29', rosen:'山村', kitan:'14:00' } },
    { dia:53, type:'公休', hei:null, doy:null, nch:null },
    { dia:54, type:'中間', hei:{ okibo:'3:30', shukkin:'5:00', tochaku:'5:30', start:'6:01', taikin:'9:27', rosen:'山村', kitan:'10:00',
                                   okibo2:'11:20', shukkin2:'12:50', tochaku2:'13:20', start2:'13:53', taikin2:'19:46', rosen2:'山村', kitan2:'20:20' },
                             doy:{ okibo:'3:35', shukkin:'5:05', tochaku:'5:35', start:'6:08', taikin:'13:51', rosen:'山村', kitan:'14:25' }, nch:{ okibo:'3:35', shukkin:'5:05', tochaku:'5:35', start:'6:08', taikin:'13:51', rosen:'山村', kitan:'14:25' } },
    { dia:55, type:'', hei:{ okibo:'4:05', shukkin:'5:35', tochaku:'6:05', start:'6:39', taikin:'18:00', rosen:'阪奈', kitan:'18:30' },
                             doy:{ okibo:'4:05', shukkin:'5:35', tochaku:'6:05', start:'6:38', taikin:'18:00', rosen:'阪奈', kitan:'18:30' }, nch:{ okibo:'4:05', shukkin:'5:35', tochaku:'6:05', start:'6:38', taikin:'18:00', rosen:'阪奈', kitan:'18:30' } },
    { dia:56, type:'', hei:{ okibo:'4:15', shukkin:'5:45', tochaku:'6:15', start:'6:45', taikin:'18:46', rosen:'西大寺', kitan:'19:20' },
                             doy:{ okibo:'5:50', shukkin:'7:20', tochaku:'7:50', start:'8:20', taikin:'18:45', rosen:'西大寺', kitan:'19:15' }, nch:{ okibo:'5:50', shukkin:'7:20', tochaku:'7:50', start:'8:20', taikin:'18:45', rosen:'西大寺', kitan:'19:15' } },
    { dia:57, type:'公休', hei:null, doy:null, nch:null },
];

// ===== マスタデータ上書き管理 =====
// 初期値のディープコピー（applyMasterOverridesで毎回ここからリセット）
const _ICHIRAN_DATA_ORIG = JSON.parse(JSON.stringify(ICHIRAN_DATA));

// 指定ダイヤ・曜日区分の「公休」表示名を返す（labelが個別設定されていればそれを、なければ既定の'公休'を返す）
function getKyukyuLabel(dia, dayType) {
  const entry = ICHIRAN_DATA.find(r => r.dia === dia);
  if (!entry) return '公休';
  if (entry.type === '公休') return entry.label || '公休';
  const rowKey = dayType === '平日' ? 'hei' : dayType === '土曜' ? 'doy' : 'nch';
  const row = entry[rowKey];
  if (row && row.type === '公休') return row.label || '公休';
  return '公休';
}



const HOLIDAYS = new Set(["2024-01-01","2024-01-08","2024-02-11","2024-02-12","2024-02-23","2024-03-20","2024-04-29","2024-05-03","2024-05-04","2024-05-05","2024-05-06","2024-07-15","2024-08-11","2024-08-12","2024-09-16","2024-09-22","2024-09-23","2024-10-14","2024-11-03","2024-11-04","2024-11-23","2025-01-01","2025-01-13","2025-02-11","2025-02-23","2025-02-24","2025-03-20","2025-04-29","2025-05-03","2025-05-04","2025-05-05","2025-05-06","2025-07-21","2025-08-11","2025-09-15","2025-09-23","2025-10-13","2025-11-03","2025-11-23","2025-11-24","2026-01-01","2026-01-12","2026-02-11","2026-02-23","2026-03-20","2026-04-29","2026-05-03","2026-05-04","2026-05-05","2026-05-06","2026-07-20","2026-08-11","2026-09-21","2026-09-22","2026-09-23","2026-10-12","2026-11-03","2026-11-23","2027-01-01","2027-01-11","2027-02-11","2027-02-23","2027-03-21","2027-03-22","2027-04-29","2027-05-03","2027-05-04","2027-05-05","2027-07-19","2027-08-11","2027-09-20","2027-09-23","2027-10-11","2027-11-03","2027-11-23"]);

const BASE_DATE = new Date(2025, 0, 1);
const DOWSTR = ['日','月','火','水','木','金','土'];

// ダイヤ改正ごとに変わるlocalStorage名前空間（同一GitHub PagesアカウントはURLが違っても同一オリジン扱いのため必須）
// このアプリ固有の値。他の改正版アプリと絶対に重複させないこと。通常のメンテナンス編集では変更しない。
const STORAGE_PREFIX = 'b202610_';

// --- Settings (persisted in localStorage) ---
// デフォルト値（キャッシュクリア時に使用）
const DEFAULT_SETTINGS = {
  baseDate: '2026-10-01',
  baseDia: 1,
  cycle: 57,
  wakeBeforeLeave:   0,
  leaveBeforeWork:   0,
  arriveBeforeStart: 0,
  returnAfterEnd:    0,
  showOkibo: true, showShukkin: true, showTochaku: true,
  showShukkinTime: true, showTaikinTime: true, showKikaku: true,
  ichiranCalcMode: true,
  showDisplayItems: false,
  showSpecialDays: false,
  specialDayRules: [
    { month:8,  day:13, dayType:'土曜' },
    { month:8,  day:14, dayType:'土曜' },
    { month:8,  day:15, dayType:'土曜' },
    { month:12, day:30, dayType:'日祝' },
    { month:12, day:31, dayType:'日祝' },
    { month:1,  day:2,  dayType:'日祝' },
    { month:1,  day:3,  dayType:'日祝' },
  ],
};

function isDefaultSettings(s) {
  // すべての値がデフォルト値と一致する場合のみ true → 警告
  // （一部だけ一致しても設定済みとみなす）
  return (
    s.baseDate        === DEFAULT_SETTINGS.baseDate        &&
    (s.baseDia           ?? DEFAULT_SETTINGS.baseDia)           === DEFAULT_SETTINGS.baseDia           &&
    (s.cycle             ?? DEFAULT_SETTINGS.cycle)             === DEFAULT_SETTINGS.cycle             &&
    (s.wakeBeforeLeave   ?? DEFAULT_SETTINGS.wakeBeforeLeave)   === DEFAULT_SETTINGS.wakeBeforeLeave   &&
    (s.leaveBeforeWork   ?? DEFAULT_SETTINGS.leaveBeforeWork)   === DEFAULT_SETTINGS.leaveBeforeWork   &&
    (s.arriveBeforeStart ?? DEFAULT_SETTINGS.arriveBeforeStart) === DEFAULT_SETTINGS.arriveBeforeStart &&
    (s.returnAfterEnd    ?? DEFAULT_SETTINGS.returnAfterEnd)    === DEFAULT_SETTINGS.returnAfterEnd
  );
}

function loadSettings() {
  try {
    const s = localStorage.getItem(STORAGE_PREFIX+'shiftSettings');
    if (s) return JSON.parse(s);
  } catch(e) {}
  return Object.assign({}, DEFAULT_SETTINGS);
}
function saveSettings(s) {
  try { localStorage.setItem(STORAGE_PREFIX+'shiftSettings', JSON.stringify(s)); } catch(e) {}
}

let SETTINGS = loadSettings();
SETTINGS.showSpecialDays = false;
SETTINGS.showDisplayItems = false;

function getBaseDate() {
  const parts = (SETTINGS.baseDate || '2026-01-01').split('-');
  return new Date(parseInt(parts[0]), parseInt(parts[1])-1, parseInt(parts[2]));
}
function getBaseDia() { return parseInt(SETTINGS.baseDia) || 1; }
function getCycle()   { return Math.max(...ICHIRAN_DATA.map(r => r.dia)); }

function getDateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function getDiaForDate(date) {
  const start = getBaseDate(); start.setHours(0,0,0,0);
  const d = new Date(date); d.setHours(0,0,0,0);
  const diff = Math.round((d - start) / 86400000);
  const cycle = getCycle();
  return ((diff + getBaseDia() - 1) % cycle + cycle) % cycle + 1;
}

function getDayType(date) {
  const dow = date.getDay();
  const key = getDateKey(date);
  // 日曜・祝日は最優先で日祝（ルールで格下げ不可）
  if (HOLIDAYS.has(key) || dow === 0) return '日祝';
  const mo = date.getMonth() + 1, da = date.getDate();
  const rules = (SETTINGS && SETTINGS.specialDayRules) || DEFAULT_SETTINGS.specialDayRules;
  const rule = rules.find(r => r.month === mo && r.day === da);
  if (dow === 6) {
    // 土曜：日祝ルールのみ適用可（土曜ルールは無視）
    if (rule && rule.dayType === '日祝') return '日祝';
    return '土曜';
  }
  // 平日：土曜・日祝どちらのルールも適用可
  if (rule) return rule.dayType;
  return '平日';
}

// スポット上書き: { "2026-05-13": 5, ... }
let DIA_OVERRIDES = {};
try { DIA_OVERRIDES = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'diaOverrides') || '{}'); } catch(e) {}

// 出勤時間臨時変更: key="YYYY-MM-DD_shiftIndex" → 分数
let SHUKKIN_OVERRIDES = {};
try { SHUKKIN_OVERRIDES = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'shukkinOverrides') || '{}'); } catch(e) {}
function saveShukkinOverrides() {
  try { localStorage.setItem(STORAGE_PREFIX+'shukkinOverrides', JSON.stringify(SHUKKIN_OVERRIDES)); } catch(e) {}
}

// 退勤時間臨時変更: key="YYYY-MM-DD_shiftIndex" → 分数
let TAIKIN_OVERRIDES = {};
try { TAIKIN_OVERRIDES = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'taikinOverrides') || '{}'); } catch(e) {}
function saveTaikinOverrides() {
  try { localStorage.setItem(STORAGE_PREFIX+'taikinOverrides', JSON.stringify(TAIKIN_OVERRIDES)); } catch(e) {}
}

// 都跡あり／なしの選択（平日に上段・下段(alt)があるダイヤ用）: { "2026-12-10": 38 } = その日は「都跡なし」
// 値はそのときのダイヤ番号。ダイヤ改正で番号が変わったら一致しなくなり、既定の「あり」に戻る。
// ※ B38 を決め打ちにしない。どのダイヤに都跡の上段・下段があるかは ICHIRAN_DATA の alt で決まる
//    （ダイヤ改正で都跡のダイヤ番号が変わっても、ICHIRAN_DATA の alt を付け替えれば動く）
let ALT_OVERRIDES = {};
try { ALT_OVERRIDES = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'altOverrides') || '{}'); } catch(e) {}
function saveAltOverrides() {
  try { localStorage.setItem(STORAGE_PREFIX+'altOverrides', JSON.stringify(ALT_OVERRIDES)); } catch(e) {}
}

function saveDiaOverrides() {
  try { localStorage.setItem(STORAGE_PREFIX+'diaOverrides', JSON.stringify(DIA_OVERRIDES)); } catch(e) {}
}

// 年休・指定公休（その日だけのフラグ。ダイヤ番号自体は変更しない）: { "2026-06-20": "年休"|"指定公休" }
let SPECIAL_DAY_OVERRIDES = {};
try { SPECIAL_DAY_OVERRIDES = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'specialDayOverrides') || '{}'); } catch(e) {}
function saveSpecialDayOverrides() {
  try { localStorage.setItem(STORAGE_PREFIX+'specialDayOverrides', JSON.stringify(SPECIAL_DAY_OVERRIDES)); } catch(e) {}
}

// 公休日の「休出できない日（予定あり）」フラグ: { "2026-08-13": true }
let KYUKYU_NG_OVERRIDES = {};
try { KYUKYU_NG_OVERRIDES = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'kyukyuNgOverrides') || '{}'); } catch(e) {}
function saveKyukyuNgOverrides() {
  try { localStorage.setItem(STORAGE_PREFIX+'kyukyuNgOverrides', JSON.stringify(KYUKYU_NG_OVERRIDES)); } catch(e) {}
}
// 予定: { "2026-12-01": [ {t:"病院", s:"09:00", e:"10:00"}, {t:"散髪", ad:true}, "旧メモ(文字列＝終日扱い)" ] }（画面表示専用。印刷・エクセルには出さない）
function _loadMemos() {
  try {
    const m = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'memos') || '{}');
    return (m && typeof m === 'object' && !Array.isArray(m)) ? m : {};
  } catch(e) { return {}; }
}
let MEMOS = _loadMemos();
function saveMemos() {
  try { localStorage.setItem(STORAGE_PREFIX+'memos', JSON.stringify(MEMOS)); } catch(e) {}
}
function _memoCount(dateKey) { const a = MEMOS[dateKey]; return Array.isArray(a) ? a.length : 0; }
function toggleKyukyuNg(dateKey) {
  if (KYUKYU_NG_OVERRIDES[dateKey]) {
    delete KYUKYU_NG_OVERRIDES[dateKey];
  } else {
    KYUKYU_NG_OVERRIDES[dateKey] = true;
  }
  saveKyukyuNgOverrides();
  // cal-day-card-overlay は view-calendar の内側にあるため、renderCalendarTab() 単体では
  // モーダルごと作り直されて閉じてしまう。_calRefreshAfterEdit() でカレンダー本体を再描画した後、
  // 開いていたカードを同じ日付で再オープンする（他の編集系と同じ安全なパターン）。
  _calRefreshAfterEdit();
}

// ダイヤ番号の変更（スポット変更／臨時ダイヤ／年休・指定公休）は最優先。
// その日の出勤・退勤の臨時変更（時刻上書き）は古いダイヤに紐づくものなので一緒に解除する。
function _clearShukkinTaikinOverridesForDate(dateKey) {
  delete SHUKKIN_OVERRIDES[dateKey + '_0'];
  delete SHUKKIN_OVERRIDES[dateKey + '_1'];
  delete TAIKIN_OVERRIDES[dateKey + '_0'];
  delete TAIKIN_OVERRIDES[dateKey + '_1'];
  saveShukkinOverrides();
  saveTaikinOverrides();
}

// DIADATAの時刻文字列（24:xx / 25:xx）をSCHEDULES形式（+00:xx）に変換
function _convTime(t) {
  if (!t) return null;
  const parts = t.split(':');
  const h = parseInt(parts[0]), m = parseInt(parts[1]);
  if (h >= 24) return '+' + String(h - 24) + ':' + String(m).padStart(2, '0');
  return h + ':' + String(m).padStart(2, '0');
}

// DIADATAの1曜日分データをSCHEDULES互換のshiftオブジェクトに変換
function _diaRowToShifts(row, dateKey) {
  if (!row || row.type === '公休') return null;
  if (row.yobi) return 'yobi';
  // 中間（前半＋後半）
  if (row.okibo2 !== undefined) {
    return [
      { shukkinTime: _convTime(row.start),  taikinTime: _convTime(row.taikin), rosen: row.rosen  || '', kikaku: _convTime(row.kitan),  _dateKey: dateKey, alt: row.alt || null },
      { shukkinTime: _convTime(row.start2), taikinTime: _convTime(row.taikin2),rosen: row.rosen2 || '', kikaku: _convTime(row.kitan2), _dateKey: dateKey, alt: row.alt || null },
    ];
  }
  return [{ shukkinTime: _convTime(row.start), taikinTime: _convTime(row.taikin), rosen: row.rosen || '', kikaku: _convTime(row.kitan), _dateKey: dateKey }];
}

function getSchedule(date) {
  const sched = _getScheduleRaw(date);
  const sp = SPECIAL_DAY_OVERRIDES[getDateKey(date)];
  if (sp) sched.special = sp;
  return sched;
}

function _getScheduleRaw(date) {
  const key = getDateKey(date);
  const dayType = getDayType(date);
  const overrideVal = DIA_OVERRIDES[key];
  let dia, rinjiType = null, rinjiLabel = null;
  if (overrideVal !== undefined) {
    if (typeof overrideVal === 'object' && overrideVal.dia === 99) {
      dia = 99;
      rinjiType = overrideVal.type || '全日';
      rinjiLabel = overrideVal.label || null;
    } else {
      dia = overrideVal;
    }
  } else {
    dia = getDiaForDate(date);
  }

  // renderIchiran内のICHIRANと同じデータをここでも参照できるよう
  // ICHIRAN_DATA としてグローバルに持つ（後述）
  // ダイヤ99 = 臨時ダイヤ
  if (dia === 99) {
    const sh1 = { shukkinTime: '0:00', taikinTime: '0:00', rosen: '', _dateKey: key };
    const sh2 = { shukkinTime: '0:00', taikinTime: '0:00', rosen: '', _dateKey: key };
    // 番号のデータがある場合は、最初に選んだ全日/中間は無視してデータを優先（1組=全日、2組=中間）
    // データがない場合（Dや番号スキップなど）は、選んだ全日/中間のまま
    if (rinjiLabel && rinjiLabel.series === 'WS' && typeof UNKOU_WS_TIME !== 'undefined') {
      const wt = UNKOU_WS_TIME['WS' + rinjiLabel.num + '-1|平'];
      if (wt) { const wp = wt.split('〜'); sh1.shukkinTime = wp[0]; sh1.taikinTime = wp[1]; rinjiType = '全日'; }
    }
    if (rinjiLabel && typeof JIKOKU_ACS !== 'undefined') {
      const jp = (JIKOKU_ACS[rinjiLabel.series] || {})[rinjiLabel.num];
      const pr = jp && jp[dayType === '土曜' ? '土' : dayType === '日祝' ? '日' : '平'];
      if (pr) {
        sh1.shukkinTime = pr[0][0]; sh1.taikinTime = pr[0][1];
        if (pr[1]) { sh2.shukkinTime = pr[1][0]; sh2.taikinTime = pr[1][1]; }
        rinjiType = pr[1] ? '中間' : '全日';
      }
    }
    const shifts = (rinjiType === '中間') ? [sh1, sh2] : [sh1];
    return { dia, dayType, shifts, rinji: true, rinjiType: rinjiType || '全日', rinjiLabel };
  }
  const entry = ICHIRAN_DATA.find(r => r.dia === dia);
  if (!entry) return { dia, dayType, kyukyu: true, kyukyuLabel: getKyukyuLabel(dia, dayType) };
  if (entry.type === '公休') return { dia, dayType, kyukyu: true, kyukyuLabel: getKyukyuLabel(dia, dayType) };
  if (entry.type === '予備') return { dia, dayType, yobi: true };

  // 曜日に対応する行を選択
  const rowKey = dayType === '平日' ? 'hei' : dayType === '土曜' ? 'doy' : 'nch';
  const row = entry[rowKey];

  if (!row) return { dia, dayType, kyukyu: true, kyukyuLabel: getKyukyuLabel(dia, dayType) };
  if (row.type === '公休') return { dia, dayType, kyukyu: true, kyukyuLabel: getKyukyuLabel(dia, dayType) };
  if (row.yobi) return { dia, dayType, yobi: true };

  const shifts = _diaRowToShifts(row, key);
  if (!shifts) return { dia, dayType, kyukyu: true, kyukyuLabel: getKyukyuLabel(dia, dayType) };
  if (shifts === 'yobi') return { dia, dayType, yobi: true };
  let badgeType = '';
  if (entry.type === '手入') badgeType = '手入';
  else if (row.shukkin2 && !row.alt) badgeType = '中間';
  // 上段（通常＝都跡あり）と下段（都跡なし）の2通りがある日は、選んだ方だけを返す（既定は「あり」）
  let outShifts = shifts, altLabel = row.alt || null;
  if (row.alt && shifts.length === 2) {
    const none = ALT_OVERRIDES[key] === dia;
    outShifts = [none ? shifts[1] : shifts[0]];
    outShifts[0].alt = none ? row.alt : null;
    altLabel = none ? row.alt : null;
  }
  return { dia, dayType, shifts: outShifts, entryType: badgeType, altLabel };
}
// その日が「都跡なし」を選んでいるか（ダイヤ番号が変わっていたら無効）
function _altNoneActive(key) {
  const v = ALT_OVERRIDES[key];
  if (v === undefined) return false;
  const p = key.split('-').map(Number);
  const s = getSchedule(new Date(p[0], p[1] - 1, p[2]));
  return s.dia === v && !!s.altLabel;
}
// 平日で、その番号に上段・下段(alt)があれば、下段の名前（例: 都跡なし）を返す
function _altNameFor(dia, key) {
  const p = key.split('-').map(Number);
  if (getDayType(new Date(p[0], p[1] - 1, p[2])) !== '平日') return null;
  const e = ICHIRAN_DATA.find(r => r.dia === dia);
  return (e && e.hei && e.hei.alt) || null;
}

function fmtTime(t) {
  if (!t) return '—';
  if (t.startsWith('+')) return '翌' + t.slice(1);
  return t;
}

// 臨時ダイヤの種別表示（カレンダー・バッジ用の短縮表記。「高速」→「高」）
function _rinjiSeriesDisp(series) {
  return series === '高速' ? '高' : series;
}

// "HH:MM" or "+HH:MM" → 総分数
function timeToMin(t) {
  if (!t) return null;
  const nextDay = t.startsWith('+');
  const s = nextDay ? t.slice(1) : t;
  const [h, m] = s.split(':').map(Number);
  return (nextDay ? 1440 : 0) + h * 60 + m;
}

// 総分数 → "HH:MM" (翌日なら "翌HH:MM")
function minToTime(min) {
  if (min === null) return '—';
  const nextDay = min >= 1440;
  const m = ((min % 1440) + 1440) % 1440;
  const hh = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, '0');
  return (nextDay ? '翌' : '') + hh + ':' + mm;
}


// 分数の差分を "H:MM" の時間表示に変換（前後シフトとの間隔表示用）
function minToDuration(min) {
  if (min === null || min === undefined || isNaN(min)) return '—';
  const total = Math.round(min);
  const sign = total < 0 ? '-' : '';
  const abs = Math.abs(total);
  const hh = Math.floor(abs / 60);
  const mm = String(abs % 60).padStart(2, '0');
  return `${sign}${hh}:${mm}`;
}

// 日付をn日ずらす
function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

// 隣接する日のスケジュールから境界時刻（またはラベル）を取得
// wantLast=true: その日の最後のシフトの退勤時刻／false: その日の最初のシフトの出勤時刻
function _boundaryFromSchedule(sched, wantLast) {
  if (!sched) return { label: null };
  if (sched.special) return { label: sched.special };
  if (sched.kyukyu) return { label: sched.kyukyuLabel || '公休' };
  if (sched.yobi) return { label: '予備' };
  if (!sched.shifts || !sched.shifts.length) return { label: null };
  const bIdx = wantLast ? sched.shifts.length - 1 : 0;
  const bSh = sched.shifts[bIdx];
  const bKey = (bSh._dateKey || '') + '_' + bIdx;
  if (wantLast) {
    const ov = TAIKIN_OVERRIDES[bKey];
    return { min: ov !== undefined ? ov : timeToMin(bSh.taikinTime) };
  }
  const ov = SHUKKIN_OVERRIDES[bKey];
  return { min: ov !== undefined ? ov : timeToMin(bSh.shukkinTime) };
}

function buildShiftCard(shifts, isKyukyu, isYobi, isRinji, specialLabel, prevSched, nextSched, rinjiLabel, kyukyuLabel) {
  // カード内の時刻表示：先頭の「翌」だけ数字(HH:MM)と同じ見た目のサイズに縮小して表示
  function cardTime(min) {
    const t = minToTime(min);
    return t.startsWith('翌') ? `<span class="yoku-prefix">翌</span>${t.slice(1)}` : t;
  }
  if (specialLabel) {
    const label = specialLabel === '年休' ? '年　休' : specialLabel;
    return `<div class="kyukyu-card"><span class="kyukyu-text" style="color:#ff21a8">${label}</span></div>`;
  }
  if (isYobi) return `<div class="kyukyu-card"><span class="yobi-text">予　備</span></div>`;
  if (isKyukyu) {
    const kText = (kyukyuLabel && kyukyuLabel !== '公休') ? kyukyuLabel : '公　休';
    return `<div class="kyukyu-card"><span class="kyukyu-icon">🏖️</span><span class="kyukyu-text">${kText}</span></div>`;
  }
  const s = SETTINGS;
  // すべて勤務開始時刻（shukkinTime）を基準にオフセット計算
  const wake   = s.wakeBeforeLeave   ?? 90;  // 勤務開始の何分前に起床
  const leave  = s.leaveBeforeWork   ?? 60;  // 勤務開始の何分前に出社
  const arrive = s.arriveBeforeStart ?? 30;  // 勤務開始の何分前に到着
  const retMin = s.returnAfterEnd    ?? 10;  // 退勤後何分で帰宅

  return `<div class="shift-cards">${shifts.map((sh, i) => {
    const dateKey = sh._dateKey || '';
    const shiftIdx = i;
    const overrideKey = dateKey + '_' + i;
    const overrideMin = SHUKKIN_OVERRIDES[overrideKey];
    const isOverride = overrideMin !== undefined;
    const workStartMin  = isOverride ? overrideMin : timeToMin(sh.shukkinTime);
    const workStartColor = isOverride ? 'var(--c-ws-ov,#b8355a)' : '#ff6a00';
    const shukkinOverrideFlag = isOverride ? ' ✎' : '';
    const taikinOverrideMin = TAIKIN_OVERRIDES[overrideKey];
    const isTaikinOverride = taikinOverrideMin !== undefined;
    const taikinTimeMin = isTaikinOverride ? taikinOverrideMin : timeToMin(sh.taikinTime);
    const taikinColor = isTaikinOverride ? 'var(--c-tk-ov,#1a5fc0)' : 'var(--c-tk,#2979ff)';
    const taikinOverrideFlag = isTaikinOverride ? ' ✎' : '';
    const okiboMin      = workStartMin !== null ? workStartMin - wake   : null;
    const shusshaMin    = workStartMin !== null ? workStartMin - leave  : null;
    const tochakuMin    = workStartMin !== null ? workStartMin - arrive : null;
    const kikakuMin     = taikinTimeMin !== null ? taikinTimeMin + retMin : null;

    // ===== 前後シフト（同日内の別シフト、または前日／翌日）との間隔 =====
    let leftBoundary;
    if (i > 0 && !sh.alt) {
      const prevSh = shifts[i - 1];
      const prevKey = (prevSh._dateKey || '') + '_' + (i - 1);
      const ov = TAIKIN_OVERRIDES[prevKey];
      leftBoundary = { min: ov !== undefined ? ov : timeToMin(prevSh.taikinTime) };
    } else {
      const b = _boundaryFromSchedule(prevSched, true);
      leftBoundary = b.label ? b : { min: (b.min !== null && b.min !== undefined) ? b.min - 1440 : null };
    }
    let rightBoundary;
    if (i < shifts.length - 1 && !sh.alt) {
      const nextSh = shifts[i + 1];
      const nextKey = (nextSh._dateKey || '') + '_' + (i + 1);
      const ov = SHUKKIN_OVERRIDES[nextKey];
      rightBoundary = { min: ov !== undefined ? ov : timeToMin(nextSh.shukkinTime) };
    } else {
      const b = _boundaryFromSchedule(nextSched, false);
      rightBoundary = b.label ? b : { min: (b.min !== null && b.min !== undefined) ? b.min + 1440 : null };
    }
    const intervalBeforeText = leftBoundary.label
      ? leftBoundary.label
      : (workStartMin !== null && leftBoundary.min !== null && leftBoundary.min !== undefined)
        ? '⏳' + minToDuration(workStartMin - leftBoundary.min)
        : '—';
    const intervalAfterText = rightBoundary.label
      ? rightBoundary.label
      : (taikinTimeMin !== null && rightBoundary.min !== null && rightBoundary.min !== undefined)
        ? '⏳' + minToDuration(rightBoundary.min - taikinTimeMin)
        : '—';

    return `
    <div class="shift-card">
      ${sh.alt ? ((i === 1 || shifts.length === 1) ? `<div class="alt-badge">${sh.alt}</div>` : '') : shifts.length > 1 ? `<div class="shift-sublabel">${i === 0 ? '中間前半' : '中間後半'}</div>` : ''}
      ${isRinji ? `<div class="rinji-badge">${rinjiLabel ? `${_rinjiSeriesDisp(rinjiLabel.series)}${rinjiLabel.num}` : '臨時ダイヤ'}</div>` : ''}
      ${s.showOkibo ? `<div class="shift-row">
        <span class="shift-icon">⏰️</span>
        <span class="shift-label">起床</span>
        <span class="shift-time" style="color:var(--c-shift-time,#1a1a1a)">${cardTime(okiboMin)}</span>
      </div>` : ''}
      ${s.showShukkin ? `<div class="shift-row">
        <span class="shift-icon car-icon">🚙</span>
        <span class="shift-label">出社（家を出る）</span>
        <span class="shift-time" style="color:var(--c-shift-time,#1a1a1a)">${cardTime(shusshaMin)}</span>
      </div>` : ''}
      ${s.showTochaku ? `<div class="shift-row">
        <span class="shift-icon building-icon">🏢</span>
        <span class="shift-label">到着（会社）</span>
        <span class="shift-time" style="color:var(--c-shift-time,#1a1a1a)">${cardTime(tochakuMin)}</span>
      </div>` : ''}
      ${s.showShukkinTime ? `<div class="shift-row">
        <span class="shift-icon">▶️</span>
        <span class="shift-label">出勤時間（${intervalBeforeText}）</span>
        <button class="shukkin-btn${isOverride ? ' override' : ''}" style="color:${workStartColor}" onclick="openShukkinNumpad('${dateKey}',${shiftIdx},'${sh.shukkinTime}')">${cardTime(workStartMin)}${shukkinOverrideFlag}</button>
      </div>` : ''}
      ${s.showTaikinTime ? `<div class="shift-row">
        <span class="shift-icon">⏹️</span>
        <span class="shift-label">退勤時間（${intervalAfterText}）</span>
        <button class="shukkin-btn${isTaikinOverride ? ' override' : ''}" style="color:${taikinColor}" onclick="openTaikinNumpad('${dateKey}',${shiftIdx},'${sh.taikinTime}')">${cardTime(taikinTimeMin)}${taikinOverrideFlag}</button>
      </div>` : ''}
      ${s.showKikaku ? `<div class="shift-row">
        <span class="shift-icon">🏠</span>
        <span class="shift-label">帰宅（家に到着）</span>
        <span class="shift-time" style="color:var(--c-shift-time,#1a1a1a)">${cardTime(kikakuMin)}</span>
      </div>` : ''}
      ${sh.rosen !== undefined ? `<div class="rosen-row"><span class="rosen-icon">🚌</span><span class="rosen-label">路線:</span><span class="rosen-val">${sh.rosen || '—'}</span>${i === 0 ? _unkouBtn(dateKey) : ''}</div>` : ''}
    </div>`;
  }).join('')}</div>`;
}

let currentView = 'calendar';

// ===== 設定一時バッファ =====
let _settingsDraft = null;

function _initSettingsDraft() {
  _settingsDraft = JSON.parse(JSON.stringify(SETTINGS));
}

function switchTab(view, dir) {
  if (view === currentView) return;
  const prev = currentView;
  currentView = view;
  document.querySelectorAll('.tab-btn').forEach((b,i) => {
    b.classList.toggle('active',
      (i===0 && view==='calendar') ||
      (i===1 && view==='ichiran') ||
      (i===2 && view==='settings')
    );
  });

  const TABS = ['calendar', 'ichiran', 'settings'];
  const toIdx = TABS.indexOf(view);

  const viewMap = {
    ichiran:  document.getElementById('view-ichiran'),
    settings: document.getElementById('view-settings'),
    calendar: document.getElementById('view-calendar'),
  };

  Object.entries(viewMap).forEach(([k, el]) => {
    if (el) el.classList.toggle('hidden', k !== view);
  });

  // 各タブの描画は、対象要素がhiddenを外されて実際に表示された後に行う。
  // 表示前（hidden状態）に描画すると要素の幅が0として測定されてしまい、
  // 予定タブのカレンダーグリッド（横幅ベースでpxを計算している）が消えて見えるバグになるため。
  if (prev === 'settings') { clearSettingsDirty(); }
  if (view === 'settings') { if (!_settingsDraft) _initSettingsDraft(); renderSettings(); }
  if (view === 'ichiran') renderIchiran();
  if (view === 'calendar') renderCalendarTab();

  const contentEl = document.querySelector('.content');
  if (view === 'ichiran') {
    const todayCard = document.querySelector('.ich-card-today');
    if (todayCard && contentEl) {
      const contentTop = contentEl.getBoundingClientRect().top;
      const cardTop = todayCard.getBoundingClientRect().top;
      contentEl.scrollTop += (cardTop - contentTop) - 8;
    } else if (contentEl) {
      contentEl.scrollTop = 0;
    }
  } else if (contentEl) {
    contentEl.scrollTop = 0;
  }
}

function chk(key) { return (_settingsDraft || SETTINGS)[key] ? 'checked' : ''; }

// ===== カレンダータブ（月表示＋Googleカレンダー反映） =====

let _calTabDate = new Date(); _calTabDate.setDate(1); _calTabDate.setHours(0,0,0,0);
const CAL_SLIDE_GAP = 20; // フリック中、月と月の境界に入れる隙間(px)

function _calPrevMonth() { _calTabDate.setMonth(_calTabDate.getMonth() - 1); renderCalendarTab(); }
function _calNextMonth() { _calTabDate.setMonth(_calTabDate.getMonth() + 1); renderCalendarTab(); }
// 「週」ショートカット：今日を含む週を、今日が選択された状態で予定の週表示に開く
function _calOpenWeek() {
  openMemo(getDateKey(new Date()));
  memoSetView('week');
}
function _calGoThisMonth() { _calTabDate = new Date(); _calTabDate.setDate(1); _calTabDate.setHours(0,0,0,0); renderCalendarTab(); }

// 指定した月（monthDate＝その月の1日のDate）の日付セルHTMLを生成する。
// 前月・当月・翌月の3パネル分をそれぞれ同じロジックで作れるように分離。
function _calBuildCellsHTML(monthDate) {
  const y = monthDate.getFullYear();
  const m = monthDate.getMonth(); // 0-11

  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7; // 0=月始まり
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const today = new Date(); today.setHours(0,0,0,0);
  const baseDate = getBaseDate(); baseDate.setHours(0,0,0,0);

  let cells = '';
  for (let i = 0; i < firstDow; i++) cells += `<div class="cal-cell cal-cell-empty"></div>`;

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(y, m, day);
    const dow = date.getDay();
    const isToday = date.getTime() === today.getTime();

    let bodyHtml, typeCls, tapAttr = '', dateBadge = '', hudCls = '';
    if (date.getTime() < baseDate.getTime()) {
      bodyHtml = '';
      typeCls = '';
    } else {
      const dayType = getDayType(date);
      const sched = getSchedule(date);
      typeCls = dayType === '土曜' ? 'doy' : dayType === '日祝' ? 'nch' : 'hei';
      tapAttr = ` onclick="_calCellTap(this, '${getDateKey(date)}')"`;
      const dateKey0 = getDateKey(date);
      const diaOv = (DIA_OVERRIDES[dateKey0] !== undefined || _altNoneActive(dateKey0)) ? ' cal-ov' : '';

      if (sched.special) {
        const specialCls = sched.special === '年休' ? 'cal-tag-nenkyu' : 'cal-tag-special';
        bodyHtml = `<div class="cal-cell-dia${diaOv}">B${sched.dia}</div><div class="cal-cell-tag ${specialCls}">${sched.special}</div>`;
      } else if (sched.kyukyu) {
        if (KYUKYU_NG_OVERRIDES[dateKey0]) {
          dateBadge = ` <span class="cal-cell-ng-icon">❌</span>`;
        }
        hudCls = (sched.kyukyuLabel && sched.kyukyuLabel !== '公休') ? ' k-don' : ' k-kyu';
        bodyHtml = `<div class="cal-cell-dia${diaOv}">B${sched.dia}</div><div class="cal-cell-tag cal-tag-kyukyu">${sched.kyukyuLabel || '公休'}</div>`;
      } else if (sched.yobi) {
        bodyHtml = `<div class="cal-cell-dia${diaOv}">B${sched.dia}</div><div class="cal-cell-tag cal-tag-yobi">予備</div>`;
      } else if (sched.rinji) {
        const sh = sched.shifts && sched.shifts[0];
        const sh2 = sched.shifts && sched.shifts[1];
        const ovKey = dateKey0 + '_0';
        const ovKey2 = dateKey0 + '_1';
        const skOv = SHUKKIN_OVERRIDES[ovKey];
        const tkOv = TAIKIN_OVERRIDES[ovKey];
        const t  = skOv !== undefined ? minToTime(skOv) : (sh ? fmtTime(sh.shukkinTime) : '—');
        const tk = tkOv !== undefined ? minToTime(tkOv) : (sh ? fmtTime(sh.taikinTime) : '—');
        let rinjiTimeHtml;
        if (sched.rinjiType === '中間' && sh2) {
          dateBadge = ` <span class="cal-cell-type-badge" style="background:#d4f0e3;color:#2d7a50">中間</span>`;
          hudCls = ' k-grn';
          const skOv2 = SHUKKIN_OVERRIDES[ovKey2];
          const tkOv2 = TAIKIN_OVERRIDES[ovKey2];
          const t2  = skOv2 !== undefined ? minToTime(skOv2) : fmtTime(sh2.shukkinTime);
          const tk2 = tkOv2 !== undefined ? minToTime(tkOv2) : fmtTime(sh2.taikinTime);
          rinjiTimeHtml = `<div class="cal-cell-time-row"><span class="${skOv !== undefined ? 'cal-ov' : ''}">${t}</span><span class="cal-cell-time-sep">-</span><span class="${tkOv !== undefined ? 'cal-ov' : ''}">${tk}</span></div>` +
                          `<div class="cal-cell-time-row cal-cell-time-row2"><span class="${skOv2 !== undefined ? 'cal-ov' : ''}">${t2}</span><span class="cal-cell-time-sep">-</span><span class="${tkOv2 !== undefined ? 'cal-ov' : ''}">${tk2}</span></div>`;
        } else {
          rinjiTimeHtml = `<div class="cal-cell-time${skOv !== undefined ? ' cal-ov' : ''}">${t}</div><div class="cal-cell-time cal-cell-time-tk${tkOv !== undefined ? ' cal-ov' : ''}">${tk}</div>`;
        }
        const rinjiTagText = sched.rinjiLabel ? `${_rinjiSeriesDisp(sched.rinjiLabel.series)}${sched.rinjiLabel.num}` : '臨時';
        bodyHtml = `<div class="cal-cell-dia cal-ov">${rinjiTagText}</div>${rinjiTimeHtml}`;
      } else {
        const sh = sched.shifts && sched.shifts[0];
        const sh2 = sched.shifts && sched.shifts[1]; // 中間ダイヤの後半
        const dia = sched.dia;
        const ovKey = dateKey0 + '_0';
        const ovKey2 = dateKey0 + '_1';
        const skOv = SHUKKIN_OVERRIDES[ovKey];
        const tkOv = TAIKIN_OVERRIDES[ovKey];
        const t  = skOv !== undefined ? minToTime(skOv) : (sh ? fmtTime(sh.shukkinTime) : '—');
        const tk = tkOv !== undefined ? minToTime(tkOv) : (sh ? fmtTime(sh.taikinTime) : '—');
        const typeBadgeMap = { '中間': ['#d4f0e3','#2d7a50'], '手入': ['#ffe8c0','#8a5500'] };
        const tb = typeBadgeMap[sched.entryType];
        dateBadge = tb ? ` <span class="cal-cell-type-badge" style="background:${tb[0]};color:${tb[1]}">${sched.entryType}</span>` : '';
        if (tb) hudCls = ' k-grn';

        let timeHtml;
        if ((sched.entryType === '中間' || sched.altLabel) && sh2) {
          const skOv2 = SHUKKIN_OVERRIDES[ovKey2];
          const tkOv2 = TAIKIN_OVERRIDES[ovKey2];
          const t2  = skOv2 !== undefined ? minToTime(skOv2) : fmtTime(sh2.shukkinTime);
          const tk2 = tkOv2 !== undefined ? minToTime(tkOv2) : fmtTime(sh2.taikinTime);
          timeHtml = `<div class="cal-cell-time-row"><span class="${skOv !== undefined ? 'cal-ov' : ''}">${t}</span><span class="cal-cell-time-sep">-</span><span class="${tkOv !== undefined ? 'cal-ov' : ''}">${tk}</span></div>` +
                     `<div class="cal-cell-time-row cal-cell-time-row2"><span class="${skOv2 !== undefined ? 'cal-ov' : ''}">${t2}</span><span class="cal-cell-time-sep">-</span><span class="${tkOv2 !== undefined ? 'cal-ov' : ''}">${tk2}</span></div>`;
        } else {
          timeHtml = `<div class="cal-cell-time${skOv !== undefined ? ' cal-ov' : ''}">${t}</div><div class="cal-cell-time cal-cell-time-tk${tkOv !== undefined ? ' cal-ov' : ''}">${tk}</div>`;
        }
        bodyHtml = `<div class="cal-cell-dia${diaOv}">B${dia}</div>${timeHtml}`;
      }
    }

    cells += `<div class="cal-cell ${typeCls}${isToday ? ' cal-cell-today' : ''}${hudCls}"${tapAttr}>
      <div class="cal-cell-date">${_memoCount(getDateKey(date)) ? `<span class="cal-memo-ul">${day}</span>` : day}${dateBadge}</div>
      ${bodyHtml}
    </div>`;
  }
  return cells;
}

function renderCalendarTab() {
  const el = document.getElementById('view-calendar');
  if (!el) return;

  const dowLabels = ['月','火','水','木','金','土','日'];
  const dowHeaderHtml = dowLabels.map((l, i) =>
    `<div class="cal-dow-label${i===6?' nch':''}${i===5?' doy':''}">${l}</div>`
  ).join('');

  const curDate  = new Date(_calTabDate);
  const prevDate = new Date(_calTabDate); prevDate.setMonth(prevDate.getMonth() - 1);
  const nextDate = new Date(_calTabDate); nextDate.setMonth(nextDate.getMonth() + 1);

  const y = curDate.getFullYear();
  const m = curDate.getMonth(); // 0-11
  const monthLabel = `${y}年${m + 1}月`;

  const prevCellsHtml = _calBuildCellsHTML(prevDate);
  const curCellsHtml  = _calBuildCellsHTML(curDate);
  const nextCellsHtml = _calBuildCellsHTML(nextDate);

  el.innerHTML = `
    <style>
      .cal-tab-wrap { padding: 34px 0 24px; margin: 0 -12px; }
      .cal-nav-row { display:flex; align-items:center; justify-content:center; gap:18px; margin-bottom:10px; position:relative; }
      .cal-nav-btn { border:none; background:#f0f0f0; border-radius:10px; width:38px; height:38px; font-size:13px; font-weight:700; color:#666; cursor:pointer; }
      .cal-nav-btn:active { background:#e0e0e0; }
      .cal-today-btn { position:absolute; right:12px; top:50%; transform:translateY(-50%); height:34px; padding:0 14px; border-radius:8px; font-size:13px; font-weight:700; color:#2d6e50; cursor:pointer; font-family:inherit; transition:all 0.12s ease; line-height:1; background:linear-gradient(170deg, #ffffff 0%, #fafafa 60%, #f0f0f0 100%); border:1px solid #dcdcdc; box-shadow:0 4px 0 #bcbcbc, 0 6px 10px rgba(0,0,0,0.18); }
      .cal-today-btn:active { box-shadow:0 1px 0 #bcbcbc, inset 0 2px 4px rgba(0,0,0,0.12); transform:translateY(calc(-50% + 3px)); }
      .cal-week-btn { right:auto; left:12px; }
      .cal-month-label { font-size:17px; font-weight:800; }
      .cal-dow-row { box-sizing:border-box; padding:0; display:grid; grid-template-columns:repeat(7,1fr); gap:2px; margin-bottom:4px; }
      .cal-dow-label { text-align:center; font-size:14px; font-weight:700; color:#888; padding-bottom:4px; }
      .cal-dow-label.doy { color:#1a5caa; }
      .cal-dow-label.nch { color:#cc3333; }
      .cal-slider-viewport { overflow:hidden; position:relative; }
      .cal-slider-track { display:flex; align-items:flex-start; gap:20px; will-change:transform; }
      .cal-panel { flex:0 0 auto; box-sizing:border-box; padding:0 0 24px; display:grid; grid-template-columns:repeat(7,1fr); grid-auto-rows:clamp(70px, calc(21px + 16vw), 90px); gap:2px; }
      .cal-cell { border-radius:9px; background:#ffffff; min-height:0; height:100%; overflow:hidden; box-sizing:border-box; padding:4px 3px; position:relative; border:1px solid rgba(100,180,140,0.28); border-bottom:3px solid rgba(70,135,98,0.42); box-shadow:none; transition: transform 0.18s ease, box-shadow 0.18s ease; }
      .cal-cell.cal-cell-pressed { transform: translateY(4px) scale(0.97); box-shadow: inset 0 3px 6px rgba(50,90,70,0.32), inset 0 1px 3px rgba(0,0,0,0.16); border-bottom-width: 1px; transition: transform 0.05s ease, box-shadow 0.05s ease; }
      .cal-cell-empty { background:transparent; box-shadow:none; border:none; }
      .cal-cell.doy { background:#dcecfa; }
      .cal-cell.nch { background:#fadede; }
      .cal-cell-today { border-color:#cc80ff; border-bottom-color:#cc80ff; box-shadow:inset 0 0 0 1.5px #cc80ff; }
      .cal-cell-date { font-size:clamp(12px, 4vw, 16px); font-weight:700; color:#666; display:flex; align-items:center; justify-content:space-between; flex-wrap:nowrap; gap:2px; overflow:hidden; }
      .cal-cell-type-badge { font-size:clamp(7px, 2.2vw, 9px); font-weight:700; padding:clamp(0px,0.3vw,1px) clamp(2px,1vw,4px); border-radius:99px; white-space:nowrap; }
      .cal-cell-ng-icon { font-size:10px; vertical-align:middle; }
      .cal-cell-dia { font-size:clamp(12px, 4vw, 16px); font-weight:700; color:#2d7a50; margin-top:clamp(0px, 0.3vw, 1px); margin-bottom:clamp(1px, 1.3vw, 5px); text-align:center; line-height:1.1; }
      .cal-cell-time { font-size:clamp(8px, 2.7vw, 11px); color:#555; line-height:1.25; }
      .cal-cell-time-tk { text-align:right; margin-top:1px; }
      .cal-cell-time-row { font-size:clamp(7.5px, 2.5vw, 10px); color:#555; text-align:left; line-height:1.25; letter-spacing:-0.3px; white-space:nowrap; font-variant-numeric:tabular-nums; }
      .cal-cell-time-row:not(.cal-cell-time-row2) { position:relative; top:1px; }
      .cal-cell-time-row2 { text-align:right; margin-top:calc(2.5px + 1.25 * (clamp(8px, 2.7vw, 11px) - clamp(7.5px, 2.5vw, 10px))); }
      .cal-cell-time-sep { color:#aaa; margin:0 0.5px; }
      .cal-cell-dia.cal-ov, .cal-cell-time.cal-ov, .cal-cell-tag.cal-ov, .cal-cell-time-row.cal-ov, .cal-cell-time-row .cal-ov { color:#ff21a8; }
      .cal-cell-tag { font-size:11px; font-weight:700; margin-top:6px; text-align:center; white-space:nowrap; }
      .cal-tag-kyukyu { color:#cc3333; font-weight:700; font-size:12px; }
      .cal-tag-yobi { color:#2d7a50; font-size:12px; }
      .cal-tag-special { color:#ff21a8; font-size:12px; }
      .cal-tag-nenkyu { color:#ff21a8; font-size:12px; }
      .cal-cell[onclick] { cursor:pointer; }
      .cal-day-card-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.45); z-index:150; display:flex; align-items:center; justify-content:center; padding:16px; }
      .cal-day-card-overlay.hidden { display:none; }
      .cal-day-card-box { background:#fff; border-radius:16px; max-width:342px; width:100%; max-height:80vh; overflow-y:auto; padding:18px 16px 16px; box-shadow:0 10px 40px rgba(0,0,0,0.25); }
      .cal-day-card-header { display:flex; align-items:center; justify-content:center; margin-bottom:4px; position:relative; min-height:38px; }
      .cal-day-card-date { font-size:20px; font-weight:800; }
      .cal-day-card-dow { font-size:13px; font-weight:700; margin-left:0; }
      .cal-day-card-mirror { visibility:hidden; }
      .cal-day-card-nav-btn {
        position:absolute; top:50%; transform:translateY(-50%);
        padding:2px 12px; border-radius:9px; font-size:13px; font-weight:700;
        color:#0b7285; cursor:pointer; white-space:nowrap;
        font-family:inherit; transition:all 0.12s ease;
        background: linear-gradient(170deg, #fffae8 0%, #f5edcc 60%, #ede0b0 100%);
        border: 1px solid #e0d4a0;
        box-shadow: 0 4px 0 #c8b878, 0 6px 10px rgba(160,130,40,0.25);
      }
      .cal-day-card-nav-btn.back { color:#c0185a; }
      .cal-day-card-nav-btn:active {
        box-shadow: 0 1px 0 #c8b878, inset 0 2px 4px rgba(0,0,0,0.12);
        transform: translateY(calc(-50% + 3px));
      }
      .cal-day-card-nav-btn.left { left:0; }
      .cal-day-card-nav-btn.right { right:0; }
      .cal-day-card-dia-row { display:flex; align-items:center; justify-content:center; margin-bottom:10px; }
      .cal-day-card-dia-row .dia-tag { font-size:18px; }
      .dia-row-side { flex:0 0 30px; display:flex; align-items:center; }
      .dia-row-side-right { justify-content:flex-start; }
      .unkou-btn { margin-left:auto; color:#0b7285; font-size:16px; padding:3px 9px; }
      #unkou-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.55); z-index:170; display:flex; align-items:center; justify-content:center; padding:10px; }
      #unkou-overlay.hidden { display:none; }
      #unkou-box { background:#fff; border-radius:16px; width:100%; max-width:560px; max-height:88vh; overflow-y:auto; padding:14px 12px 12px; box-shadow:0 10px 40px rgba(0,0,0,0.3); }
      .unkou-title { text-align:center; font-size:18px; font-weight:800; margin-bottom:8px; }
      .unkou-cap { font-size:17px; font-weight:700; color:#2d6e50; margin:10px 0 3px; }
      .unkou-wrap { overflow-x:auto; border:1px solid #cfd8d2; border-radius:8px; background:#fff; -webkit-overflow-scrolling:touch; }
      .unkou-wrap img { display:block; width:1800px; max-width:none; }
      .unkou-sub { font-size:17px; font-weight:700; color:#2d6e50; }
      .unkou-hint { font-size:11px; color:#888; text-align:center; margin-top:6px; }
      .cal-day-card-close { margin-top:14px; width:100%; padding:12px; border:none; border-radius:10px; background:#eee; color:#333; font-size:14px; font-weight:700; cursor:pointer; }
      .cal-day-card-close:active { background:#ddd; }
      /* 予定メモ（画面専用）: メモのある日は日付の数字に赤いアンダーラインを引く（色は変えない）。印刷は別処理なので影響しない */
      .cal-memo-ul { text-decoration:underline; text-decoration-color:#e60000; text-decoration-thickness:2px; text-underline-offset:2px; }
      /* カード下のボタン行: 左1/3は空け、「閉じる」は文字幅で中央、「メモ」は右詰め */
      .cal-day-card-btnrow { display:grid; grid-template-columns:1fr 1fr 1fr; align-items:center; margin-top:14px; }
      .cal-day-card-btnrow .cal-day-card-close { margin-top:0; width:auto; padding:12px 18px; }
      .cal-day-card-btnrow .btn-close { grid-column:2; justify-self:center; padding:9px 18px; background:linear-gradient(170deg, #f6f6f6 0%, #dedede 100%); border:1px solid #c4c4c4; border-bottom:3px solid #a8a8a8; box-shadow:0 2px 0 #a8a8a8, 0 3px 6px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.8); transition:all 0.1s ease; }
      .cal-day-card-btnrow .btn-close:active { border-bottom-width:1px; transform:translateY(2px); box-shadow:inset 0 2px 4px rgba(0,0,0,0.12), 0 1px 0 #a8a8a8; }
      .cal-day-card-btnrow .memo-add { padding:9px 18px; font-size:14px; background:linear-gradient(170deg, #ff8a3d 0%, #e65100 100%); border:1px solid #cc4700; border-bottom:3px solid #a63a00; box-shadow:0 2px 0 #a63a00, 0 3px 6px rgba(230,81,0,0.25), inset 0 1px 0 rgba(255,255,255,0.45); transition:all 0.1s ease; }
      .cal-day-card-btnrow .memo-add:active { border-bottom-width:1px; transform:translateY(2px); box-shadow:inset 0 2px 4px rgba(0,0,0,0.2), 0 1px 0 #a63a00; }
      .cal-day-card-btnrow .btn-memo { grid-column:3; justify-self:end; padding:9px 18px; opacity:0.55; background:linear-gradient(170deg, #ffe2cc 0%, #ffcfaa 100%); color:#000; border:1px solid #efb085; border-bottom:3px solid #dc9558; box-shadow:0 2px 0 #dc9558, 0 3px 6px rgba(230,81,0,0.12), inset 0 1px 0 rgba(255,255,255,0.8); transition:all 0.1s ease; }
      .cal-day-card-btnrow .btn-memo.has-memo { opacity:1; }
      .cal-day-card-btnrow .btn-memo:active { border-bottom-width:1px; transform:translateY(2px); box-shadow:inset 0 2px 4px rgba(0,0,0,0.12), 0 1px 0 #dc9558; }
      #memo-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.55); z-index:160; display:flex; align-items:center; justify-content:center; padding:0; }
      #memo-overlay.hidden { display:none; }
      #memo-box { background:#fff; border-radius:16px; max-width:560px; width:calc(100% - 28px); max-height:80vh; overflow-y:auto; padding:18px 16px 16px; box-shadow:0 10px 40px rgba(0,0,0,0.3); }
      .memo-title { font-size:18px; font-weight:700; text-align:center; margin-bottom:12px; color:#333; }
      .memo-editing { font-size:12px; font-weight:700; color:#e65100; margin-bottom:4px; }
      .memo-input-row { display:flex; flex-direction:column; gap:8px; }
      #memo-input, #memo-desc { width:100%; box-sizing:border-box; padding:10px; border:1px solid #ccc; border-radius:10px; font-size:18px; font-family:inherit; resize:none; }
      .memo-actions { display:flex; gap:8px; justify-content:flex-end; }
      .memo-add { border:none; background:#e65100; color:#fff; border-radius:10px; padding:10px 18px; font-size:14px; font-weight:700; cursor:pointer; }
      .memo-cancel { border:none; background:#eee; color:#333; border-radius:10px; padding:10px 18px; font-size:14px; font-weight:700; cursor:pointer; }
      #tt-scroll { height:min(40vh,300px); overflow-y:auto; overscroll-behavior:contain; border:1px solid #ddd; border-radius:10px; margin-bottom:12px; background:#fff; }
      #tt-inner { --hp:48px; position:relative; height:calc(var(--hp) * 24); margin:10px 0 10px; }
      .tt-hr { position:absolute; left:0; right:0; height:0; border-top:1px solid #e0e0e0; }
      .tt-hr span { position:absolute; left:0; top:-9px; width:48px; text-align:right; font-size:13px; color:#333; background:#fff; padding-right:6px; box-sizing:border-box; }
      .tt-area { position:absolute; left:54px; right:6px; top:0; bottom:0; }
      .tt-blk { position:absolute; box-sizing:border-box; background:#52996a; color:#fff; border-radius:6px; padding:2px 5px; overflow:hidden; font-size:14px; line-height:1.25; cursor:pointer; }
      .tt-blk b { display:block; font-size:14px; font-weight:500; }
      .tt-blk span { display:block; font-size:14px; opacity:0.95; }
      .tt-carry { opacity:0.6; cursor:default; }
      .tt-sel { outline:3px solid #e65100; z-index:999 !important; }
      .tt-adwrap { display:flex; flex-direction:column; gap:4px; margin-bottom:8px; }
      .tt-ad { background:#e8f3ec; border-left:5px solid #52996a; border-radius:6px; padding:6px 8px; font-size:14px; font-weight:500; color:#333; white-space:nowrap; overflow:hidden; text-overflow:clip; cursor:pointer; }
      .tt-ad span { margin-right:8px; }
      .memo-ad-row { display:flex; align-items:center; gap:8px; font-size:16px; color:#333; }
      .memo-ad-row input { width:20px; height:20px; }
      .memo-time-row { display:flex; gap:10px; }
      .memo-time-row label { flex:1; display:flex; align-items:center; gap:6px; font-size:14px; color:#333; }
      .memo-time-row input { flex:1; min-width:0; padding:8px; font-size:17px; border:1px solid #ccc; border-radius:10px; font-family:inherit; }
      .memo-delbtn { border:none; background:#fde2e2; color:#cc3333; border-radius:10px; padding:10px 18px; font-size:14px; font-weight:700; cursor:pointer; }
      .tt-band { position:absolute; left:0; right:0; box-sizing:border-box; background:#959ed4; border-radius:6px; padding:1px 6px; text-align:left; font-size:14px; font-weight:500; color:#fff; overflow:hidden; white-space:nowrap; }
      .tt-band-carry { opacity:0.6; }
      .tt-blk { z-index:1; }
      .tt-blk.c-purple, .tt-ad.c-purple, .wk-chip.c-purple, .memo-sw.c-purple { background:#959ed4; color:#fff; }
      .tt-blk.c-green, .tt-ad.c-green, .wk-chip.c-green, .memo-sw.c-green { background:#52996a; color:#fff; }
      .tt-blk.c-red, .tt-ad.c-red, .wk-chip.c-red, .memo-sw.c-red { background:#e4573b; color:#fff; }
      .tt-blk.c-orange, .tt-ad.c-orange, .wk-chip.c-orange, .memo-sw.c-orange { background:#ef8a3c; color:#fff; }
      .tt-blk.c-pink, .tt-ad.c-pink, .wk-chip.c-pink, .memo-sw.c-pink { background:#ef968c; color:#3a0d0d; }
      .tt-ad[class*=" c-"], .wk-chip[class*=" c-"] { border-left:none; }
      .memo-ad-lab { display:flex; align-items:center; gap:8px; }
      .memo-colors { margin-left:auto; display:flex; gap:12px; padding-right:4px; }
      .memo-sw { width:30px; height:30px; border-radius:50%; border:none; padding:0; cursor:pointer; }
      .memo-sw.on { outline:3px solid #333; outline-offset:2px; }
      #memo-confirm .master-confirm-btns { justify-content:center; gap:12px; }
      #memo-confirm .master-confirm-ok, #memo-confirm .master-confirm-cancel { flex:0 0 auto; padding:9px 18px; font-size:14px; }
      .tt-ad-auto { border-left:none; cursor:default; }
      .tt-band.k-kyu, .tt-ad-auto.k-kyu, .wk-chip-auto.k-kyu { background:#e4573b; color:#fff; }
      .tt-band.k-sp, .tt-ad-auto.k-sp, .wk-chip-auto.k-sp, .tt-band.k-nenkyu, .tt-ad-auto.k-nenkyu, .wk-chip-auto.k-nenkyu { background:#ef968c; color:#3a0d0d; }
      .cal-day-card-btnrow .memo-viewbtn { grid-column:1; justify-self:start; }
      #wk-wrap { display:flex; flex-direction:column; flex:1 1 auto; min-height:0; touch-action:pan-y; }
      .wk-row { display:grid; grid-template-columns:48px repeat(7, 1fr); flex:0 0 auto; }
      .wk-h { text-align:center; padding:2px 0 4px; cursor:pointer; font-size:13px; font-weight:700; }
      .wk-h b { display:inline-block; min-width:30px; height:30px; line-height:30px; border-radius:50%; font-size:18px; }
      .wk-sel b { background:#2d7a50; color:#fff; }
      .wk-adrow { max-height:84px; overflow-y:auto; margin-bottom:4px; }
      .wk-ad { min-width:0; }
      .wk-chip { font-size:13px; font-weight:400; line-height:21px; height:21px; margin:1px 1px 3px; padding:0 3px; background:#e8f3ec; border-left:3px solid #52996a; border-radius:5px; color:#333; white-space:nowrap; overflow:hidden; text-overflow:clip; cursor:pointer; }
      .wk-chip-auto { border-left:none; cursor:default; }
      .tt-area-wk { position:absolute; left:48px; right:0; top:0; bottom:0; display:grid; grid-template-columns:repeat(7, 1fr); }
      .wk-col { position:relative; border-left:1px solid #e9e9e9; min-width:0; cursor:pointer; }
      .wk-blk { padding:1px 2px; font-size:13px; border-radius:4px; }
      .wk-blk b { font-size:13px; font-weight:400; word-break:break-all; }
      .wk-band { font-size:13px; font-weight:400; padding:1px 2px; white-space:normal; word-break:break-all; line-height:1.2; }
      #memo-box.memo-list-mode { display:flex; flex-direction:column; width:100%; max-width:none; border-radius:0; height:100vh; height:100dvh; max-height:none; overflow:hidden; padding:max(8px, env(safe-area-inset-top)) 6px max(8px, env(safe-area-inset-bottom)); }
      #memo-box.memo-list-mode .memo-title { margin-bottom:6px; }
      #memo-box.memo-list-mode .cal-day-card-btnrow { margin-top:8px; }
      #memo-box.memo-list-mode #tt-scroll { flex:1 1 auto; height:auto; min-height:0; margin-bottom:0; }
      #memo-box.memo-list-mode .tt-adwrap, #memo-box.memo-list-mode .memo-title, #memo-box.memo-list-mode .cal-day-card-btnrow { flex:0 0 auto; }
      #cal-day-card-box .shift-card {
        background: #fdfaef;
        border: 1px solid rgba(90,150,115,0.45);
        border-bottom: 3px solid rgba(70,130,95,0.5);
        box-shadow:
          0 4px 0 rgba(80,140,105,0.30),
          0 8px 18px rgba(50,100,75,0.18),
          inset 0 1px 0 rgba(255,255,255,0.9);
      }
    </style>
    <div class="cal-tab-wrap">
      <div class="cal-nav-row">
        <button class="cal-today-btn cal-week-btn" onclick="_calOpenWeek()">週</button>
        <button class="cal-nav-btn" onclick="_calPrevMonth()">◀</button>
        <div class="cal-month-label">${monthLabel}</div>
        <button class="cal-nav-btn" onclick="_calNextMonth()">▶</button>
        <button class="cal-today-btn" onclick="_calGoThisMonth()">当月</button>
      </div>
      <div class="cal-dow-row">${dowHeaderHtml}</div>
      <div class="cal-slider-viewport" id="cal-slider-viewport">
        <div class="cal-slider-track" id="cal-slider-track">
          <div class="cal-panel" id="cal-panel-prev">${prevCellsHtml}</div>
          <div class="cal-panel" id="cal-panel-cur">${curCellsHtml}</div>
          <div class="cal-panel" id="cal-panel-next">${nextCellsHtml}</div>
        </div>
      </div>
    </div>
    <div id="cal-day-card-overlay" class="cal-day-card-overlay hidden" onclick="if(event.target===this) closeCalDayCard()">
      <div class="cal-day-card-box" id="cal-day-card-box"></div>
    </div>
  `;

  // ビューポート・トラック・各パネルの幅をpx単位で固定し、当月パネルの実高さに合わせる。
  // （%とcalc()を毎フレーム計算させるとドラッグ時にカクつくため、pxで一度だけ計算する）
  const viewport = document.getElementById('cal-slider-viewport');
  const track = document.getElementById('cal-slider-track');
  const prevPanel = document.getElementById('cal-panel-prev');
  const curPanel = document.getElementById('cal-panel-cur');
  const nextPanel = document.getElementById('cal-panel-next');
  if (viewport && track && curPanel) {
    const vw = viewport.clientWidth;
    const pitch = vw + CAL_SLIDE_GAP; // 1パネル分の移動量（パネル幅＋境界の隙間）
    track.style.width = (vw * 3 + CAL_SLIDE_GAP * 2) + 'px';
    [prevPanel, curPanel, nextPanel].forEach(p => { if (p) p.style.width = vw + 'px'; });
    track.style.transition = 'none';
    track.style.transform = `translateX(${-pitch}px)`;

    viewport.style.transition = 'none';
    viewport.style.height = curPanel.offsetHeight + 'px';
  }
}

// 印刷用：1日分のセルHTML生成（画面用 _calBuildCellsHTML のロジックを流用。
// 前月/翌月の日付にも対応できるよう単体の日付を受け取る形にしたもの）
function _printBuildDayCellHTML(date, isAdjacent) {
  const day = date.getDate();
  const today = new Date(); today.setHours(0,0,0,0);
  const baseDate = getBaseDate(); baseDate.setHours(0,0,0,0);
  const isToday = date.getTime() === today.getTime();

  let bodyHtml, typeCls, dateBadge = '';
  if (date.getTime() < baseDate.getTime()) {
    bodyHtml = '';
    typeCls = '';
  } else {
    const dayType = getDayType(date);
    const sched = getSchedule(date);
    typeCls = dayType === '土曜' ? 'doy' : dayType === '日祝' ? 'nch' : 'hei';
    const dateKey0 = getDateKey(date);
    const diaOv = (DIA_OVERRIDES[dateKey0] !== undefined || _altNoneActive(dateKey0)) ? ' cal-ov' : '';

    if (sched.special) {
      const specialCls = sched.special === '年休' ? 'cal-tag-nenkyu' : 'cal-tag-special';
      bodyHtml = `<div class="cal-cell-dia${diaOv}">B${sched.dia}</div><div class="cal-cell-tag ${specialCls}">${sched.special}</div>`;
    } else if (sched.kyukyu) {
      bodyHtml = `<div class="cal-cell-dia${diaOv}">B${sched.dia}</div><div class="cal-cell-tag cal-tag-kyukyu">${sched.kyukyuLabel || '公休'}</div>`;
    } else if (sched.yobi) {
      bodyHtml = `<div class="cal-cell-dia${diaOv}">B${sched.dia}</div><div class="cal-cell-tag cal-tag-yobi">予備</div>`;
    } else if (sched.rinji) {
      const sh = sched.shifts && sched.shifts[0];
      const sh2 = sched.shifts && sched.shifts[1];
      const ovKey = dateKey0 + '_0';
      const ovKey2 = dateKey0 + '_1';
      const skOv = SHUKKIN_OVERRIDES[ovKey];
      const tkOv = TAIKIN_OVERRIDES[ovKey];
      const t  = skOv !== undefined ? minToTime(skOv) : (sh ? fmtTime(sh.shukkinTime) : '—');
      const tk = tkOv !== undefined ? minToTime(tkOv) : (sh ? fmtTime(sh.taikinTime) : '—');
      let rinjiTimeHtml;
      if (sched.rinjiType === '中間' && sh2) {
        dateBadge = ` <span class="cal-cell-type-badge" style="background:#d4f0e3;color:#2d7a50">中間</span>`;
        const skOv2 = SHUKKIN_OVERRIDES[ovKey2];
        const tkOv2 = TAIKIN_OVERRIDES[ovKey2];
        const t2  = skOv2 !== undefined ? minToTime(skOv2) : fmtTime(sh2.shukkinTime);
        const tk2 = tkOv2 !== undefined ? minToTime(tkOv2) : fmtTime(sh2.taikinTime);
        rinjiTimeHtml = `<div class="cal-cell-time-row"><span class="${skOv !== undefined ? 'cal-ov' : ''}">${t}</span><span class="cal-cell-time-sep">-</span><span class="${tkOv !== undefined ? 'cal-ov' : ''}">${tk}</span></div>` +
                        `<div class="cal-cell-time-row cal-cell-time-row2"><span class="${skOv2 !== undefined ? 'cal-ov' : ''}">${t2}</span><span class="cal-cell-time-sep">-</span><span class="${tkOv2 !== undefined ? 'cal-ov' : ''}">${tk2}</span></div>`;
      } else {
        rinjiTimeHtml = `<div class="cal-cell-time${skOv !== undefined ? ' cal-ov' : ''}">${t}</div><div class="cal-cell-time cal-cell-time-tk${tkOv !== undefined ? ' cal-ov' : ''}">${tk}</div>`;
      }
      const rinjiTagText = sched.rinjiLabel ? `${_rinjiSeriesDisp(sched.rinjiLabel.series)}${sched.rinjiLabel.num}` : '臨時';
      const rinjiIsSplit = sched.rinjiType === '中間' && sh2;
      bodyHtml = `<div class="cal-cell-dia cal-ov">${rinjiTagText}</div>${rinjiTimeHtml}${_printBuildRouteRowHTML(sh, sh2, rinjiIsSplit)}`;
    } else {
      const sh = sched.shifts && sched.shifts[0];
      const sh2 = sched.shifts && sched.shifts[1];
      const dia = sched.dia;
      const ovKey = dateKey0 + '_0';
      const ovKey2 = dateKey0 + '_1';
      const skOv = SHUKKIN_OVERRIDES[ovKey];
      const tkOv = TAIKIN_OVERRIDES[ovKey];
      const t  = skOv !== undefined ? minToTime(skOv) : (sh ? fmtTime(sh.shukkinTime) : '—');
      const tk = tkOv !== undefined ? minToTime(tkOv) : (sh ? fmtTime(sh.taikinTime) : '—');
      const typeBadgeMap = { '中間': ['#d4f0e3','#2d7a50'], '手入': ['#ffe8c0','#8a5500'] };
      const tb = typeBadgeMap[sched.entryType];
      dateBadge = tb ? ` <span class="cal-cell-type-badge" style="background:${tb[0]};color:${tb[1]}">${sched.entryType}</span>` : '';

      let timeHtml;
      const isSplit = (sched.entryType === '中間' || sched.altLabel) && sh2;
      if (isSplit) {
        const skOv2 = SHUKKIN_OVERRIDES[ovKey2];
        const tkOv2 = TAIKIN_OVERRIDES[ovKey2];
        const t2  = skOv2 !== undefined ? minToTime(skOv2) : fmtTime(sh2.shukkinTime);
        const tk2 = tkOv2 !== undefined ? minToTime(tkOv2) : fmtTime(sh2.taikinTime);
        timeHtml = `<div class="cal-cell-time-row"><span class="${skOv !== undefined ? 'cal-ov' : ''}">${t}</span><span class="cal-cell-time-sep">-</span><span class="${tkOv !== undefined ? 'cal-ov' : ''}">${tk}</span></div>` +
                   `<div class="cal-cell-time-row cal-cell-time-row2"><span class="${skOv2 !== undefined ? 'cal-ov' : ''}">${t2}</span><span class="cal-cell-time-sep">-</span><span class="${tkOv2 !== undefined ? 'cal-ov' : ''}">${tk2}</span></div>`;
      } else {
        timeHtml = `<div class="cal-cell-time${skOv !== undefined ? ' cal-ov' : ''}">${t}</div><div class="cal-cell-time cal-cell-time-tk${tkOv !== undefined ? ' cal-ov' : ''}">${tk}</div>`;
      }
      bodyHtml = `<div class="cal-cell-dia${diaOv}">B${dia}</div>${timeHtml}${_printBuildRouteRowHTML(sh, sh2, isSplit)}`;
    }
  }

  return `<div class="cal-cell ${typeCls}${isToday ? ' cal-cell-today' : ''}${isAdjacent ? ' cal-cell-adjacent' : ''}">
    <div class="cal-cell-date"><span class="cal-cell-daynum">${day}</span>${dateBadge}</div>
    ${bodyHtml}
  </div>`;
}

// 印刷用：登録されている路線名をそのまま出力する（中間ダイヤは2つの路線名を1行に並べる）
function _printBuildRouteRowHTML(sh, sh2, isSplit) {
  const r1 = sh && sh.rosen !== undefined ? (sh.rosen || '—') : null;
  const r2 = isSplit && sh2 && sh2.rosen !== undefined ? (sh2.rosen || '—') : null;
  if (r1 === null && r2 === null) return '';
  const text = r2 !== null ? `${r1 !== null ? r1 : '—'} / ${r2}` : r1;
  return `<div class="cal-cell-route"><span class="cal-cell-route-fit">${text}</span></div>`;
}

// 印刷用：月始まり/月末の空欄を前月末/翌月頭の日付で埋めたグリッドHTMLを生成
// セルの高さを毎月一定にするため、実際の週数(4〜6週)にかかわらず
// 常に6週分の枠を確保し、余った週は罫線なしの空白セルで埋める。
const PRINT_CAL_FIXED_ROWS = 6;

function _printBuildMonthGridHTML(monthDate) {
  const y = monthDate.getFullYear();
  const m = monthDate.getMonth(); // 0-11

  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7; // 0=月始まり
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const totalDaysShown = firstDow + daysInMonth;
  const rows = Math.ceil(totalDaysShown / 7);
  const trailingCount = rows * 7 - totalDaysShown;

  let cells = '';
  for (let i = firstDow; i >= 1; i--) {
    const date = new Date(y, m, 1 - i); // 前月分（Dateのロールオーバーを利用）
    cells += _printBuildDayCellHTML(date, true);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(y, m, day);
    cells += _printBuildDayCellHTML(date, false);
  }
  for (let j = 1; j <= trailingCount; j++) {
    const date = new Date(y, m, daysInMonth + j); // 翌月分（Dateのロールオーバーを利用）
    cells += _printBuildDayCellHTML(date, true);
  }

  // 実際の週数が6週未満なら、罫線なしの空白セルで6週分まで埋める
  const padRows = PRINT_CAL_FIXED_ROWS - rows;
  if (padRows > 0) {
    for (let k = 0; k < padRows * 7; k++) {
      cells += `<div class="cal-cell cal-cell-pad"></div>`;
    }
  }

  return { cells, rows: PRINT_CAL_FIXED_ROWS };
}

// 指定した期間（開始年月〜終了年月）をA4縦向けで1ヶ月1ページずつ印刷する（手書き記入欄付き）
function printCalendarRange(sy, sm, ey, em) {
  const printArea = document.getElementById('print-calendar-area');
  if (!printArea) return;

  const dowLabels = ['月','火','水','木','金','土','日'];
  const dowHeaderHtml = dowLabels.map((l, i) =>
    `<div class="print-cal-dow-label${i===6?' nch':''}${i===5?' doy':''}">${l}</div>`
  ).join('');

  const total = (ey - sy) * 12 + (em - sm) + 1;
  let pagesHtml = '';
  for (let i = 0; i < total; i++) {
    const monthDate = new Date(sy, sm - 1 + i, 1);
    const monthLabel = `${monthDate.getFullYear()}年${monthDate.getMonth() + 1}月`;
    const { cells: cellsHtml, rows } = _printBuildMonthGridHTML(monthDate);
    pagesHtml += `
    <div class="print-cal-page">
      <div class="print-cal-title">${monthLabel}</div>
      <div class="print-cal-dow-row">${dowHeaderHtml}</div>
      <div class="print-cal-grid" style="--rows:${rows}">${cellsHtml}</div>
    </div>`;
  }
  printArea.innerHTML = pagesHtml;

  // 印刷用CSS(mm基準)は画面上でも同じ寸法になるよう .pc-active で有効化しているので、
  // ここで実際にレイアウトさせてから「中間ダイヤの1行表示」がセル幅に収まるか測定する。
  printArea.classList.add('pc-active');

  requestAnimationFrame(() => {
    _printFitCombinedTimeRows();
    setTimeout(() => {
      window.print();
    }, 30);
  });
}

// 路線記入欄（中間ダイヤは空欄が2つ）がセル幅を超えていたら、
// 収まるまでフォントサイズを少しずつ縮小する（印刷プレビュー用のmm実寸で測定）
function _printFitCombinedTimeRows() {
  const containers = document.querySelectorAll('#print-calendar-area .cal-cell-route');
  containers.forEach(container => {
    const fit = container.querySelector('.cal-cell-route-fit');
    if (!fit) return;
    let fontSize = 8.5; // pt。CSS側の初期値と合わせる
    fit.style.fontSize = fontSize + 'pt';
    let guard = 0;
    while (fit.scrollWidth > container.clientWidth && fontSize > 5.5 && guard < 20) {
      fontSize -= 0.25;
      fit.style.fontSize = fontSize + 'pt';
      guard++;
    }
  });
}

// 印刷ダイアログを閉じた後、画面上に出していた印刷用プレビューを片付ける
window.addEventListener('afterprint', () => {
  const printArea = document.getElementById('print-calendar-area');
  if (printArea) {
    printArea.classList.remove('pc-active');
    printArea.innerHTML = '';
  }
});

// ============================================================
// エクセル出力機能（期間指定でGoogleカレンダー用データを書き出す）
// ============================================================
let _rangeMode = 'xlsx'; // 'xlsx' | 'print'
const PRINT_MAX_MONTHS = 6;
function openXlsxRangeModal(mode) {
  const overlay = document.getElementById('xlsx-range-overlay');
  if (!overlay) return;
  _rangeMode = mode === 'print' ? 'print' : 'xlsx';
  document.getElementById('xlsx-range-title').textContent = _rangeMode === 'print' ? '期間を指定して印刷' : '期間を指定してエクセル出力';
  document.getElementById('xlsx-range-ok').textContent = _rangeMode === 'print' ? '印刷する' : '出力する';

  const now = new Date(_calTabDate);
  const curY = now.getFullYear(), curM = now.getMonth() + 1;
  const yStart = curY - 1, yEnd = curY + 2;

  const ySel = (id, selectedY) => {
    let html = '';
    for (let y = yStart; y <= yEnd; y++) {
      html += `<option value="${y}"${y === selectedY ? ' selected' : ''}>${y}</option>`;
    }
    document.getElementById(id).innerHTML = html;
  };
  const mSel = (id, selectedM) => {
    let html = '';
    for (let m = 1; m <= 12; m++) {
      html += `<option value="${m}"${m === selectedM ? ' selected' : ''}>${m}</option>`;
    }
    document.getElementById(id).innerHTML = html;
  };

  ySel('xlsx-start-y', curY);
  mSel('xlsx-start-m', curM);
  ySel('xlsx-end-y', curY);
  mSel('xlsx-end-m', curM);

  overlay.classList.remove('hidden');
}

function closeXlsxRangeModal() {
  const overlay = document.getElementById('xlsx-range-overlay');
  if (overlay) overlay.classList.add('hidden');
}

// SHUKKIN_OVERRIDES/TAIKIN_OVERRIDESを反映した実際の出退勤「分」を返す
function _xlsxEffectiveMin(dateKey, idx, isStart, rawTime) {
  const ovKey = dateKey + '_' + idx;
  const ov = isStart ? SHUKKIN_OVERRIDES[ovKey] : TAIKIN_OVERRIDES[ovKey];
  if (ov !== undefined) return ov;
  return timeToMin(rawTime);
}

function _xlsxAddDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function _xlsxMinToHM(min) {
  const m = ((min % 1440) + 1440) % 1440;
  return { hh: Math.floor(m / 60), mm: m % 60 };
}

// 指定期間（開始日〜終了日、両端含む）のGoogleカレンダー用行データを組み立てる
function _xlsxBuildRows(startDate, endDate) {
  const rows = [];
  const cur = new Date(startDate);
  while (cur <= endDate) {
    const dateKey = getDateKey(cur);
    const sched = getSchedule(cur);

    if (sched.kyukyu || sched.yobi) {
      const label = sched.special || (sched.yobi ? '予備' : (sched.kyukyuLabel || '公休'));
      rows.push([sched.dia, label, new Date(cur), '', new Date(cur), '', 'off', true]);
    } else if (sched.shifts) {
      const subject = sched.rinji
        ? (sched.rinjiLabel ? `${_rinjiSeriesDisp(sched.rinjiLabel.series)}${sched.rinjiLabel.num}` : '臨時')
        : sched.dia;
      (sched.altLabel ? sched.shifts.slice(0, 1) : sched.shifts).forEach((sh, idx) => {
        const startMin = _xlsxEffectiveMin(dateKey, idx, true, sh.shukkinTime);
        const endMin = _xlsxEffectiveMin(dateKey, idx, false, sh.taikinTime);
        if (startMin === null || endMin === null) return;
        const sHM = _xlsxMinToHM(startMin), eHM = _xlsxMinToHM(endMin);
        const startDateObj = _xlsxAddDays(cur, Math.floor(startMin / 1440));
        const endDateObj = _xlsxAddDays(cur, Math.floor(endMin / 1440));
        rows.push([
          subject,
          sh.rosen || '',
          startDateObj, `${sHM.hh}:${String(sHM.mm).padStart(2,'0')}`,
          endDateObj, `${eHM.hh}:${String(eHM.mm).padStart(2,'0')}`,
          'off', ''
        ]);
      });
    }
    cur.setDate(cur.getDate() + 1);
  }
  return rows;
}

function _confirmPrintRange() {
  const sy = parseInt(document.getElementById('xlsx-start-y').value, 10);
  const sm = parseInt(document.getElementById('xlsx-start-m').value, 10);
  const ey = parseInt(document.getElementById('xlsx-end-y').value, 10);
  const em = parseInt(document.getElementById('xlsx-end-m').value, 10);
  const total = (ey - sy) * 12 + (em - sm) + 1;
  if (total < 1) {
    alert('⚠️ 開始年月が終了年月より後になっています');
    return;
  }
  if (total > PRINT_MAX_MONTHS) {
    alert(`⚠️ 印刷は${PRINT_MAX_MONTHS}ヶ月までです（現在${total}ヶ月）`);
    return;
  }
  closeXlsxRangeModal();
  printCalendarRange(sy, sm, ey, em);
}

function confirmXlsxExport() {
  if (_rangeMode === 'print') { _confirmPrintRange(); return; }
  if (!window.XLSX) {
    alert('⚠️ エクセル出力ライブラリの読み込みに失敗しました。通信環境を確認してもう一度お試しください。');
    return;
  }
  const sy = parseInt(document.getElementById('xlsx-start-y').value, 10);
  const sm = parseInt(document.getElementById('xlsx-start-m').value, 10);
  const ey = parseInt(document.getElementById('xlsx-end-y').value, 10);
  const em = parseInt(document.getElementById('xlsx-end-m').value, 10);

  const startDate = new Date(sy, sm - 1, 1);
  const endDate = new Date(ey, em, 0); // 終了月の末日

  if (startDate > endDate) {
    alert('⚠️ 開始年月が終了年月より後になっています');
    return;
  }

  const header = ['Subject','Description','Start Date','Start Time','End Date','End Time','Reminder On/Off','All Day Event'];
  const rows = _xlsxBuildRows(startDate, endDate);
  const ws = XLSX.utils.aoa_to_sheet([header, ...rows], { cellDates: true });
  ws['!cols'] = [{wch:8},{wch:14},{wch:12},{wch:9},{wch:12},{wch:9},{wch:8},{wch:9}];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

  const fname = `出勤スケジュール_${sy}${String(sm).padStart(2,'0')}-${ey}${String(em).padStart(2,'0')}.xlsx`;
  XLSX.writeFile(wb, fname);

  closeXlsxRangeModal();
}

let _calCardOpenDateKey = null;
let _calCardOriginDateKey = null;

function _calCellTap(el, dateKey) {
  el.classList.add('cal-cell-pressed');
  setTimeout(() => {
    el.classList.remove('cal-cell-pressed');
    openCalDayCard(dateKey);
  }, 60);
}
function openCalDayCard(dateKey, keepOrigin) {
  if (!keepOrigin) _calCardOriginDateKey = dateKey;
  _calCardOpenDateKey = dateKey;
  const parts = dateKey.split('-').map(Number);
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  const dow = ['日','月','火','水','木','金','土'][date.getDay()];
  const dowColor = date.getDay() === 0 ? 'var(--c-dow-sun,#cc3333)' : date.getDay() === 6 ? 'var(--c-dow-sat,#1a5caa)' : 'var(--c-dow-wk,#666)';
  const sched = getSchedule(date);
  const isDiaOverride = DIA_OVERRIDES[dateKey] !== undefined;
  const origDia = getDiaForDate(date);
  const diaLabel = isDiaOverride ? `<span style="color:var(--c-dia-from,#2d7a50)">B${origDia}→</span>B${sched.dia}` : `B${sched.dia}`;

  // ナビゲーションボタン：元の日（初回オープン日）なら「前日／翌日」、
  // 前日側へ移動していれば右詰めの「戻る」、翌日側へ移動していれば左詰めの「戻る」のみ表示。
  let navHtml = '';
  if (dateKey === _calCardOriginDateKey) {
    navHtml = `
      <button class="cal-day-card-nav-btn left" onclick="_calDayCardNav(-1)">◀ 前日</button>
      <button class="cal-day-card-nav-btn right" onclick="_calDayCardNav(1)">翌日 ▶</button>`;
  } else if (dateKey < _calCardOriginDateKey) {
    navHtml = `<button class="cal-day-card-nav-btn back right" onclick="_calDayCardGoBack()">戻る ▶</button>`;
  } else {
    navHtml = `<button class="cal-day-card-nav-btn back left" onclick="_calDayCardGoBack()">◀ 戻る</button>`;
  }

  const box = document.getElementById('cal-day-card-box');
  if (!box) return;
  box.innerHTML = `
    <div class="cal-day-card-header">
      ${navHtml}
      <span class="cal-day-card-mirror" aria-hidden="true"><span class="cal-day-card-date">${String(parts[2]).slice(1)}</span><span class="cal-day-card-dow">（${dow}）</span></span>
      <span class="cal-day-card-date">${parts[1]}/</span><span class="cal-day-card-date">${String(parts[2])[0]}</span><span class="cal-day-card-date">${String(parts[2]).slice(1)}</span>
      <span class="cal-day-card-dow" style="color:${dowColor}">（${dow}）</span>
      <span class="cal-day-card-mirror" aria-hidden="true"><span class="cal-day-card-date">${parts[1]}/</span></span>
    </div>
    
    <div class="cal-day-card-dia-row">
      <span class="dia-row-side" aria-hidden="true"></span>
      <button class="dia-tag${isDiaOverride ? ' dia-override' : ''}"
        onclick="openDiaNumpad('${dateKey}', ${sched.dia})"
        title="タップでダイヤ番号を変更">${diaLabel}${isDiaOverride ? ' ✎' : ''}</button>
      <span class="dia-row-side dia-row-side-right">${sched.kyukyu ? `<button id="kyukyu-ng-btn" class="kyukyu-ng-btn${KYUKYU_NG_OVERRIDES[dateKey] ? ' on' : ''}" onclick="event.preventDefault(); event.stopPropagation(); toggleKyukyuNg('${dateKey}'); return false;" title="休出できない日（予定あり）">❌</button>` : ''}</span>
    </div>
    ${buildShiftCard(sched.shifts, sched.kyukyu, sched.yobi, sched.rinji, sched.special, getSchedule(addDays(date, -1)), getSchedule(addDays(date, 1)), sched.rinjiLabel, sched.kyukyuLabel)}
    <div class="cal-day-card-btnrow">
      <button class="cal-day-card-close btn-close" onclick="closeCalDayCard()">閉じる</button>
      <button class="cal-day-card-close btn-memo${_memoCount(dateKey) ? ' has-memo' : ''}" onclick="openMemo('${dateKey}')">予定</button>
    </div>
  `;
  document.getElementById('cal-day-card-overlay').classList.remove('hidden');
}

// ===== 系統表（運行図の画像を表示） =====
function _unkouBtn(dateKey) {
  if (!dateKey) return '';
  const p = dateKey.split('-').map(Number);
  if (p.length !== 3 || p.some(isNaN)) return '';
  if (!_unkouKeys(getSchedule(new Date(p[0], p[1] - 1, p[2]))).length) return '';
  return `<button class="shukkin-btn unkou-btn" onclick="openUnkou('${dateKey}')">系統表</button>`;
}
function _unkouWorkText(k) {
  const w = (typeof UNKOU_WORK !== 'undefined' && UNKOU_WORK[k] || '').split(' ');
  return w.length === 2 ? `拘束時間 ${w[0]}　労働時間 ${w[1]}` : '';
}
function _unkouKeys(sched) {
  // 臨時ダイヤでWSを選んだ日は、WS実ダイヤの系統表（平日のみ）
  if (sched && sched.rinji && sched.rinjiLabel && sched.rinjiLabel.series === 'WS' && typeof UNKOU_WS_IMG !== 'undefined')
    return Object.keys(UNKOU_WS_IMG).filter(k => k.startsWith('WS' + sched.rinjiLabel.num + '-'));
  if (!sched || !sched.shifts || sched.kyukyu || sched.yobi || sched.rinji) return [];
  if (typeof UNKOU_IMG === 'undefined') return [];
  const d = sched.dayType === '土曜' ? '土' : sched.dayType === '日祝' ? '日' : '平';
  return Object.keys(UNKOU_IMG).filter(k => k.startsWith(sched.dia + '-') && k.endsWith('|' + d));
}
function openUnkou(dateKey) {
  const parts = dateKey.split('-').map(Number);
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  const sched = getSchedule(date);
  const keys = _unkouKeys(sched);
  if (!keys.length) return;
  const dow = ['日','月','火','水','木','金','土'][date.getDay()];
  let ov = document.getElementById('unkou-overlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'unkou-overlay';
    ov.className = 'hidden';
    ov.onclick = e => { if (e.target === ov) closeUnkou(); };
    ov.innerHTML = '<div id="unkou-box"></div>';
    document.body.appendChild(ov);
  }
  document.getElementById('unkou-box').innerHTML = `
    <div class="unkou-title"${sched.dayType === '土曜' ? ' style="color:#1a5caa"' : sched.dayType === '日祝' ? ' style="color:#cc3333"' : ''}>${sched.rinji ? 'WS' + sched.rinjiLabel.num : 'B' + sched.dia} 系統表　${parts[1]}/${parts[2]}（${dow}）${sched.dayType}</div>
    ${keys.map(k => `<div class="unkou-cap">${k.split('|')[0]}　${UNKOU_TIME[k] || ''}<br><span class="unkou-sub">${_unkouWorkText(k)}</span></div><div class="unkou-wrap"${k.startsWith('WS') ? ' data-ws="1"' : ''} data-start="${(UNKOU_TIME[k] || '4:00').split('〜')[0]}"><img src="${UNKOU_IMG[k]}" alt="系統表 ${k}"></div>`).join('')}
    <div class="unkou-hint">横にスクロールして見てな</div>
    <button class="cal-day-card-close" onclick="closeUnkou()">閉じる</button>`;
  ov.classList.remove('hidden');
  ov.querySelectorAll('.unkou-wrap').forEach(w => {
    const img = w.firstElementChild;
    const go = () => {
      const [h, m] = w.dataset.start.split(':').map(Number);
      const M = w.dataset.ws ? UNKOU_WS_META : UNKOU_META;
      w.scrollLeft = Math.max(0, (M.p4 + ((h + m / 60) - 4) * M.pph) * (img.width / M.W) - 40);
    };
    if (img.complete) go(); else img.onload = go;
  });
}
function closeUnkou() {
  const ov = document.getElementById('unkou-overlay');
  if (ov) ov.classList.add('hidden');
}

function _calDayCardNav(deltaDays) {
  if (!_calCardOpenDateKey) return;
  const parts = _calCardOpenDateKey.split('-').map(Number);
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  const newKey = getDateKey(addDays(date, deltaDays));
  openCalDayCard(newKey, true);
}

function _calDayCardGoBack() {
  if (_calCardOriginDateKey) openCalDayCard(_calCardOriginDateKey, true);
}

function closeCalDayCard() {
  _calCardOpenDateKey = null;
  _calCardOriginDateKey = null;
  const ov = document.getElementById('cal-day-card-overlay');
  if (ov) ov.classList.add('hidden');
}

// ===== 予定メモ（記入・回覧・編集・削除） =====
let _memoDateKey = null;
let _memoEditIndex = null; // 編集中のメモの位置（null＝新規入力）
function _memoEsc(t) {
  return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function openMemo(dateKey) {
  _memoDateKey = dateKey;
  _memoEditIndex = null;
  _memoMode = 'list';
  _memoSc = null;
  _memoView = 'day';
  _memoWeekStart = null;
  let ov = document.getElementById('memo-overlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'memo-overlay';
    ov.className = 'hidden';
    ov.onclick = e => { if (e.target === ov) closeMemo(); };
    ov.innerHTML = '<div id="memo-box"></div>';
    document.body.appendChild(ov);
  }
  ov.classList.remove('hidden');
  _memoRender();
}
// 予定: 文字列＝旧メモ（時間なし→終日扱い）／ {t,s,e}＝時間あり ／ {t,ad:true}＝終日
function _memoNorm(x) { return (typeof x === 'string') ? { t: x, ad: true } : x; }
function _memoHM(s) { const a = String(s).split(':'); return (+a[0]) * 60 + (+a[1]); }
// その日のダイヤ番号・出勤〜退勤を、予定の時間表に自動で入れるためのデータ（表示専用）
function _memoAuto(dateKey) {
  const p = dateKey.split('-').map(Number);
  const sc = getSchedule(new Date(p[0], p[1] - 1, p[2]));
  const out = { ad: [], segs: [] };
  const tag = sc.rinji ? (sc.rinjiLabel ? `${sc.rinjiLabel.series}${sc.rinjiLabel.num}` : '臨時') : 'B' + sc.dia;
  // 色の種類: work=青紫（普通の出勤）／sp=指定公休・ダイヤ変更(99)／nenkyu=年休／kyu=公休(赤)／yobi=予備
  // ダイヤを変更した日（ダイヤ変更・都跡なし）は、帯全体を薄ピンク(sp)にする。出勤・退勤を変更した枠は、その枠だけ薄ピンクにする
  const diaChanged = DIA_OVERRIDES[dateKey] !== undefined || !!sc.altLabel;
  const kind = sc.special === '年休' ? 'nenkyu' : (sc.special || sc.rinji || diaChanged) ? 'sp' : 'work';
  const label = tag + (sc.special || '');
  // 指定公休・年休の日も、元のダイヤ（ダイヤ変更前）の出勤〜退勤をそのまま出す
  (sc.shifts || []).forEach((sh, i) => {
    const k = (sh._dateKey || dateKey) + '_' + i;
    const so = SHUKKIN_OVERRIDES[k], eo = TAIKIN_OVERRIDES[k];
    const s = so !== undefined ? so : timeToMin(sh.shukkinTime);
    const e = eo !== undefined ? eo : timeToMin(sh.taikinTime);
    if (s === null || e === null || e <= s) return;
    out.segs.push({ tag, label, kind: (kind === 'work' && (so !== undefined || eo !== undefined)) ? 'sp' : kind, s, e });
  });
  if (out.segs.length) return out;
  if (sc.special) out.ad.push({ tag, text: sc.special, kind });
  else if (sc.kyukyu) out.ad.push({ tag, text: (sc.kyukyuLabel && sc.kyukyuLabel !== '公休') ? sc.kyukyuLabel : '公休', kind: 'kyu' });
  else if (sc.yobi) out.ad.push({ tag, text: '予備', kind: 'yobi' });
  else out.ad.push({ tag, text: '時間未設定', kind: sc.rinji ? 'sp' : 'yobi' });
  return out;
}
function _memoPrevKey(dateKey) {
  const p = dateKey.split('-').map(Number);
  return getDateKey(new Date(p[0], p[1] - 1, p[2] - 1));
}
// 重なった予定を横に並べる（列番号 col と、その塊の列数 cols を付ける）
function _memoLayout(list) {
  // 重なった予定は横に並べず、後から始まる方を少し右にずらして上に重ねる
  list.sort((a, b) => a.s - b.s || b.e - a.e);
  const ends = [];
  list.forEach((sg, i) => {
    let c = ends.findIndex(en => en <= sg.s);
    if (c < 0) { c = ends.length; ends.push(sg.le); } else ends[c] = sg.le;
    sg.col = c; sg.z = i + 1;
  });
}
// 枠の位置：上下に少し隙間を空け、重なりの深さ分だけ左をずらす
function _memoPos(sg, PX, minH, step) {
  return `top:calc(var(--hp) * ${sg.s / 60} + 1.5px);height:max(${minH}px, calc(var(--hp) * ${(sg.e - sg.s) / 60} - 3px));left:${sg.col * step + 1}px;right:1px;z-index:${sg.z}`;
}
let _memoMode = 'list'; // 'list'＝予定表 / 'form'＝追加・編集フォーム
let _memoSc = null;     // 予定表のスクロール位置（フォームから戻った時に復元）
let _memoView = 'day';  // 'day'＝日表示 / 'week'＝週表示
let _memoWeekStart = null; // 週表示の月曜日の日付キー
let _memoHourPx = 48;   // 週表示の1時間の高さ(px)。2本指で24〜120に伸び縮み
let _memoDayPx = 48;    // 日表示の1時間の高さ(px)。同じく2本指で伸び縮み
let _memoFormColor = 'green'; // 追加・編集フォームで選んでいる表の色
const MEMO_COLORS = [['purple', '紫'], ['green', '緑'], ['red', '赤'], ['orange', 'オレンジ'], ['pink', 'ピンク']];
// その日の予定・自動のダイヤ帯をまとめて作る（日表示・週表示で共用）
function _memoDayData(key) {
  const raw = Array.isArray(MEMOS[key]) ? MEMOS[key] : [];
  const adList = [], segs = [];
  raw.forEach((x, i) => {
    const m = _memoNorm(x);
    if (m.ad || !m.s || !m.e) { adList.push({ m, i }); return; }
    const s = _memoHM(m.s), e = _memoHM(m.e);
    segs.push({ m, i, s, e: e > s ? e : 1440 });
  });
  // 前日から日をまたいで来た予定（0:00〜終了時刻）
  const prev = MEMOS[_memoPrevKey(key)];
  if (Array.isArray(prev)) prev.forEach(x => {
    const m = _memoNorm(x);
    if (m.ad || !m.s || !m.e) return;
    const e = _memoHM(m.e);
    if (e > 0 && e < _memoHM(m.s)) segs.push({ m, i: -1, s: 0, e, carry: true });
  });
  // ダイヤ番号＋出勤〜退勤（自動）
  const auto = _memoAuto(key);
  const autoSegs = auto.segs.map(a => ({ tag: a.tag, label: a.label, kind: a.kind, s: a.s, e: Math.min(a.e, 1440), rawE: a.e }));
  _memoAuto(_memoPrevKey(key)).segs.forEach(a => {
    if (a.e > 1440) autoSegs.push({ tag: a.tag, label: a.label, kind: a.kind, s: 0, e: a.e - 1440, carry: true });
  });
  const all = segs.concat(autoSegs);
  all.forEach(sg => sg.le = Math.max(sg.e, sg.s + 22));
  _memoLayout(all);
  return { raw, adList, segs, auto, autoSegs };
}
function _memoMonday(key) {
  const p = key.split('-').map(Number);
  const off = (new Date(p[0], p[1] - 1, p[2]).getDay() + 6) % 7;
  return getDateKey(new Date(p[0], p[1] - 1, p[2] - off));
}
function _memoDayHtml(D, hrs) {
  const PX = 0.8; // 1時間=48px
  const bands = D.autoSegs.map(a => {
    const tm = a.carry ? `〜${minToTime(a.e)}（前日から）` : `${minToTime(a.s)}〜${minToTime(a.rawE)}`;
    return `<div class="tt-band k-${a.kind}${a.carry ? ' tt-band-carry' : ''}" style="${_memoPos(a, PX, 18, 6)}">${a.label}　${tm}</div>`;
  }).join('');
  const blks = D.segs.map(sg => {
    const cross = !sg.carry && _memoHM(sg.m.e) < _memoHM(sg.m.s);
    const tm = sg.carry ? `〜${sg.m.e}（前日から）` : (cross ? `${sg.m.s}〜翌${sg.m.e}` : `${sg.m.s}〜${sg.m.e}`);
    return `<div class="tt-blk c-${sg.m.c || 'green'}${sg.carry ? ' tt-carry' : ''}${!sg.carry && sg.i === _memoEditIndex ? ' tt-sel' : ''}" style="${_memoPos(sg, PX, 18, 6)}"${sg.carry ? '' : ` onclick="memoEdit(${sg.i})"`}><b>${_memoEsc(sg.m.t.split('\n')[0])}</b><span>${tm}</span></div>`;
  }).join('');
  const autoAd = D.auto.ad.map(o => `<div class="tt-ad tt-ad-auto k-${o.kind}"><span>${o.tag}</span>${_memoEsc(o.text)}</div>`).join('');
  const userAd = D.adList.map(o => `<div class="tt-ad c-${o.m.c || 'green'}${o.i === _memoEditIndex ? ' tt-sel' : ''}" onclick="memoEdit(${o.i})"><span>終日</span>${_memoEsc(o.m.t)}</div>`).join('');
  const adHtml = (autoAd || userAd) ? `<div class="tt-adwrap">${autoAd}${userAd}</div>` : '';
  return {
    html: `<div id="wk-wrap">${adHtml}<div id="tt-scroll"><div id="tt-inner" style="--hp:${_memoDayPx}px">${hrs}<div class="tt-area">${bands}${blks}</div></div></div></div>`,
    starts: D.segs.concat(D.autoSegs).filter(x => !x.carry).map(x => x.s)
  };
}
function _memoWeekHtml(hrs) {
  const PX = 0.8;
  const w0 = _memoWeekStart.split('-').map(Number);
  const names = ['日','月','火','水','木','金','土'];
  let head = '<div></div>', adrow = '<div></div>', cols = '', starts = [], first = null, last = null;
  for (let i = 0; i < 7; i++) {
    const dt = new Date(w0[0], w0[1] - 1, w0[2] + i);
    const key = getDateKey(dt);
    if (i === 0) first = dt;
    if (i === 6) last = dt;
    const D = _memoDayData(key);
    const t = getDayType(dt);
    const col = t === '土曜' ? '#1a5caa' : t === '日祝' ? '#cc3333' : '#444';
    head += `<div class="wk-h${key === _memoDateKey ? ' wk-sel' : ''}" style="color:${col}" onclick="memoSelectDay('${key}')"><div>${names[dt.getDay()]}</div><b>${dt.getDate()}</b></div>`;
    const chips = D.auto.ad.map(o => `<div class="wk-chip wk-chip-auto k-${o.kind}">${_memoEsc(o.tag.replace(/^B/, '') + o.text)}</div>`).join('')
      + D.adList.map(o => `<div class="wk-chip c-${o.m.c || 'green'}" onclick="event.stopPropagation();memoEditAt('${key}',${o.i})">${_memoEsc(o.m.t.split('\n')[0])}</div>`).join('');
    adrow += `<div class="wk-ad" onclick="memoOpenDay('${key}')">${chips}</div>`;
    const bands = D.autoSegs.map(a => `<div class="tt-band wk-band k-${a.kind}${a.carry ? ' tt-band-carry' : ''}" style="${_memoPos(a, PX, 16, 4)}">${a.label}</div>`).join('');
    const blks = D.segs.map(sg => {
      return `<div class="tt-blk wk-blk c-${sg.m.c || 'green'}${sg.carry ? ' tt-carry' : ''}" style="${_memoPos(sg, PX, 16, 4)}"${sg.carry ? '' : ` onclick="event.stopPropagation();memoEditAt('${key}',${sg.i})"`}><b>${_memoEsc(sg.m.t.split('\n')[0])}</b></div>`;
    }).join('');
    cols += `<div class="wk-col" onclick="memoOpenDay('${key}')">${bands}${blks}</div>`;
    starts = starts.concat(D.segs.concat(D.autoSegs).filter(x => !x.carry).map(x => x.s));
  }
  return {
    title: `${first.getMonth() + 1}/${first.getDate()}〜${last.getMonth() + 1}/${last.getDate()}`,
    html: `<div id="wk-wrap"><div class="wk-row">${head}</div><div class="wk-row wk-adrow">${adrow}</div><div id="tt-scroll"><div id="tt-inner" style="--hp:${_memoHourPx}px">${hrs}<div class="tt-area-wk">${cols}</div></div></div></div>`,
    starts
  };
}
function _memoRender() {
  if (!_memoDateKey) return;
  const p = _memoDateKey.split('-').map(Number);
  const dow = ['日','月','火','水','木','金','土'][new Date(p[0], p[1] - 1, p[2]).getDay()];
  const raw = Array.isArray(MEMOS[_memoDateKey]) ? MEMOS[_memoDateKey] : [];
  const editing = _memoEditIndex !== null && raw[_memoEditIndex] !== undefined;
  if (!editing) _memoEditIndex = null;
  const cur = editing ? _memoNorm(raw[_memoEditIndex]) : null;
  const box = document.getElementById('memo-box');
  const dayTitle = `📅 予定　${p[1]}/${p[2]}（${dow}）`;
  if (_memoMode === 'form') {
    _memoFormColor = editing ? (cur.c || 'green') : 'green';
    box.className = '';
    box.innerHTML = `
      <div class="memo-title">${dayTitle}</div>
      <div id="memo-form" class="memo-input-row">
        ${editing ? '<div class="memo-editing">✏️ 編集中</div>' : ''}
        <input type="text" id="memo-input" maxlength="100" placeholder="項目（表に表示）">
        <textarea id="memo-desc" rows="3" maxlength="500" placeholder="説明"></textarea>
        <div class="memo-ad-row"><label class="memo-ad-lab"><input type="checkbox" id="memo-ad" onchange="memoToggleAd()">終日</label><span class="memo-colors">${MEMO_COLORS.map(([k, n]) => `<button type="button" class="memo-sw c-${k}${k === _memoFormColor ? ' on' : ''}" aria-label="${n}" onclick="memoPickColor('${k}')"></button>`).join('')}</span></div>
        <div class="memo-time-row"><label>開始<input type="time" id="memo-s"></label><label>終了<input type="time" id="memo-e"></label></div>
        <div class="memo-actions"><button class="memo-cancel" onclick="memoCancelEdit()">キャンセル</button>${editing ? '<button class="memo-delbtn" onclick="memoDelete(_memoEditIndex)">削除</button>' : ''}<button class="memo-add" onclick="memoSubmit()">${editing ? '更新' : '追加'}</button></div>
      </div>`;
    const sEl = document.getElementById('memo-s'), eEl = document.getElementById('memo-e'), adEl = document.getElementById('memo-ad');
    if (editing) {
      const lines = String(cur.t).split('\n'); // 旧メモの複数行は、1行目＝項目、2行目以降＝説明に振り分ける
      document.getElementById('memo-input').value = lines[0];
      document.getElementById('memo-desc').value = [lines.slice(1).join('\n'), cur.d || ''].filter(Boolean).join('\n');
      adEl.checked = !!(cur.ad || !cur.s || !cur.e);
      sEl.value = cur.s || '09:00';
      eEl.value = cur.e || '10:00';
    } else {
      sEl.value = '09:00';
      eEl.value = '10:00';
    }
    memoToggleAd();
    return;
  }
  let hrs = '';
  for (let h = 0; h < 24; h++) hrs += `<div class="tt-hr" style="top:calc(var(--hp) * ${h})"><span>${h}:00</span></div>`;
  const week = _memoView === 'week';
  const V = week ? _memoWeekHtml(hrs) : _memoDayHtml(_memoDayData(_memoDateKey), hrs);
  box.className = 'memo-list-mode';
  box.innerHTML = `
    <div class="memo-title">${week ? '📅 予定　' + V.title : dayTitle}</div>
    ${V.html}
    <div class="cal-day-card-btnrow"><button class="cal-day-card-close btn-close memo-viewbtn" onclick="memoSetView('${week ? 'day' : 'week'}')">${week ? '日' : '週'}</button><button class="cal-day-card-close btn-close" onclick="closeMemo()">閉じる</button><button class="memo-add" style="grid-column:3;justify-self:end" onclick="memoOpenAdd()">追加</button></div>`;
  const sc = document.getElementById('tt-scroll');
  const fit = (sc.clientHeight - 20) / 24; // 0〜24時がスクロール無しで全部収まる1時間の高さ
  if (fit > 0 && (week ? _memoHourPx : _memoDayPx) < fit) {
    if (week) _memoHourPx = fit; else _memoDayPx = fit;
    document.getElementById('tt-inner').style.setProperty('--hp', fit + 'px');
  }
  if (_memoSc !== null) sc.scrollTop = _memoSc;
  else {
    const first = V.starts.length ? Math.min(...V.starts) : 6 * 60;
    sc.scrollTop = Math.max(0, first / 60 - 1) * (week ? _memoHourPx : _memoDayPx);
  }
  // 左右フリック：週表示は前の週／翌週、日表示は前日／翌日。2本指（つまむ・縦にフリック）で表を伸び縮み（日・週とも）
  const wrap = document.getElementById('wk-wrap');
  let x0 = null, y0 = null, pinch = null;
  const getHp = () => week ? _memoHourPx : _memoDayPx;
  const setHp = v => { if (week) _memoHourPx = v; else _memoDayPx = v; };
  wrap.addEventListener('touchstart', e => {
    if (e.touches.length === 2) {
      x0 = null;
      const a = e.touches[0], b = e.touches[1];
      const scEl = document.getElementById('tt-scroll');
      const top = scEl.getBoundingClientRect().top;
      const mid = (a.clientY + b.clientY) / 2;
      pinch = { dist: Math.max(Math.abs(a.clientY - b.clientY), 40), mid, top, hp: getHp(),
                anchor: (scEl.scrollTop + mid - top - 10) / getHp() };
    } else if (e.touches.length === 1 && !pinch) {
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }
  }, { passive: true });
  wrap.addEventListener('touchmove', e => {
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    const a = e.touches[0], b = e.touches[1];
    const dist = Math.max(Math.abs(a.clientY - b.clientY), 40);
    const drag = (a.clientY + b.clientY) / 2 - pinch.mid; // 下へ＝伸ばす、上へ＝縮める
    const fitHp = Math.max(8, (document.getElementById('tt-scroll').clientHeight - 20) / 24); // 縮小の限界＝1日ぜんぶが収まる高さ
    const hp = Math.max(fitHp, Math.min(120, pinch.hp * (dist / pinch.dist) * Math.exp(drag / 250)));
    setHp(hp);
    document.getElementById('tt-inner').style.setProperty('--hp', hp + 'px');
    document.getElementById('tt-scroll').scrollTop = pinch.anchor * hp + 10 - (pinch.mid - pinch.top);
  }, { passive: false });
  wrap.addEventListener('touchend', e => {
    if (pinch) { if (e.touches.length < 2) pinch = null; x0 = null; return; }
    if (x0 === null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - x0, dy = t.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (week) memoWeekShift(dx < 0 ? 1 : -1); else memoDayShift(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
  wrap.addEventListener('touchcancel', () => { x0 = null; pinch = null; }, { passive: true });
}
function memoPickColor(c) {
  _memoFormColor = c;
  document.querySelectorAll('.memo-sw').forEach(b => b.classList.toggle('on', b.classList.contains('c-' + c)));
}
function memoToggleAd() {
  const ad = document.getElementById('memo-ad').checked;
  document.getElementById('memo-s').disabled = ad;
  document.getElementById('memo-e').disabled = ad;
  document.querySelector('.memo-time-row').style.opacity = ad ? '0.4' : '1';
}
// 新規追加、または編集中なら上書き更新（改行は保持。前後の空白・空行だけ取り除く）
function memoSubmit() {
  const el = document.getElementById('memo-input');
  const text = el ? el.value.trim().slice(0, 100) : '';
  const dEl = document.getElementById('memo-desc');
  const desc = dEl ? dEl.value.replace(/\r\n?/g, '\n').trim().slice(0, 500) : '';
  if (!_memoDateKey || !text) return;
  const ad = document.getElementById('memo-ad').checked;
  const s = document.getElementById('memo-s').value, e = document.getElementById('memo-e').value;
  if (!ad) {
    if (!s || !e) { alert('⚠️ 開始と終了の時間を入れてください\n（時間を決めない予定は「終日」にチェック）'); return; }
    if (s === e) { alert('⚠️ 開始と終了が同じ時間になっています'); return; }
  }
  const item = { t: text, c: _memoFormColor };
  if (desc) item.d = desc;
  if (ad) item.ad = true; else { item.s = s; item.e = e; }
  // いきなり反映せず、確認フォームを出す（OKで反映）
  _memoConfirmOpen(item);
}
// 確認フォーム（追加・更新を押したあと、OKを押すまで反映しない）
let _memoPending = null;
function _memoConfirmOpen(item) {
  _memoPending = item;
  const isEdit = _memoEditIndex !== null && Array.isArray(MEMOS[_memoDateKey]) && _memoEditIndex < MEMOS[_memoDateKey].length;
  const p = _memoDateKey.split('-').map(Number);
  const cn = (MEMO_COLORS.find(c => c[0] === item.c) || ['', ''])[1];
  let ov = document.getElementById('memo-confirm');
  if (!ov) { ov = document.createElement('div'); ov.id = 'memo-confirm'; ov.className = 'alert-overlay'; document.body.appendChild(ov); }
  ov.classList.remove('hidden');
  ov.innerHTML = `<div class="master-confirm-box">
    <div class="master-confirm-title">この内容で${isEdit ? '更新' : '追加'}しますか？</div>
    <div class="master-confirm-sub" style="font-size:13px;color:var(--c-cfm-sub,#555);text-align:left"><b>${_memoEsc(item.t)}</b><br>${p[1]}/${p[2]}　${item.ad ? '終日' : item.s + '〜' + item.e}　${cn}</div>
    <div class="master-confirm-btns"><button class="master-confirm-cancel" onclick="memoConfirmCancel()">キャンセル</button><button class="master-confirm-ok" onclick="memoConfirmOk()">OK</button></div>
  </div>`;
}
function _memoConfirmClose() {
  _memoPending = null;
  const ov = document.getElementById('memo-confirm');
  if (ov) ov.remove();
}
function memoConfirmCancel() { _memoConfirmClose(); }
function memoConfirmOk() {
  const item = _memoPending;
  _memoConfirmClose();
  if (!item || !_memoDateKey) return;
  if (!Array.isArray(MEMOS[_memoDateKey])) MEMOS[_memoDateKey] = [];
  const list = MEMOS[_memoDateKey];
  if (_memoEditIndex !== null && _memoEditIndex < list.length) {
    list[_memoEditIndex] = item;
  } else {
    list.push(item);
  }
  _memoEditIndex = null;
  _memoMode = 'list';
  saveMemos();
  _memoRender();
  _calRefreshAfterEdit();
}
function _memoSaveScroll() {
  const sc = document.getElementById('tt-scroll');
  if (sc) _memoSc = sc.scrollTop;
}
function memoOpenAdd() {
  _memoSaveScroll();
  _memoEditIndex = null;
  _memoMode = 'form';
  _memoRender();
}
function memoEdit(index) {
  const list = MEMOS[_memoDateKey];
  if (!Array.isArray(list) || index < 0 || index >= list.length) return;
  _memoSaveScroll();
  _memoEditIndex = index;
  _memoMode = 'form';
  _memoRender();
}
function memoCancelEdit() {
  _memoEditIndex = null;
  _memoMode = 'list';
  _memoRender();
}
function memoSetView(v) {
  _memoView = v;
  if (v === 'week') _memoWeekStart = _memoMonday(_memoDateKey);
  _memoSc = null;
  _memoRender();
}
function memoOpenDay(key) {
  _memoDateKey = key;
  _memoView = 'day';
  _memoSc = null;
  _memoRender();
}
function memoDayShift(n) {
  const p = _memoDateKey.split('-').map(Number);
  _memoDateKey = getDateKey(new Date(p[0], p[1] - 1, p[2] + n));
  _memoSaveScroll();
  _memoRender();
}
function memoWeekShift(n) {
  const p = _memoWeekStart.split('-').map(Number);
  _memoWeekStart = getDateKey(new Date(p[0], p[1] - 1, p[2] + 7 * n));
  _memoSaveScroll();
  _memoRender();
}
function memoSelectDay(key) {
  _memoDateKey = key;
  _memoSaveScroll();
  _memoRender();
}
function memoEditAt(key, index) {
  _memoDateKey = key;
  memoEdit(index);
}
function memoDelete(index) {
  const list = MEMOS[_memoDateKey];
  if (!Array.isArray(list) || index < 0 || index >= list.length) return;
  const t = _memoNorm(list[index]).t;
  const head = t.split('\n')[0];
  if (!confirm('この予定を削除しますか？\n「' + head.slice(0, 20) + (head.length > 20 || t.includes('\n') ? '…' : '') + '」')) return;
  list.splice(index, 1);
  if (!list.length) delete MEMOS[_memoDateKey];
  _memoEditIndex = null;
  _memoMode = 'list';
  saveMemos();
  _memoRender();
  _calRefreshAfterEdit();
}
function closeMemo() {
  _memoDateKey = null;
  const ov = document.getElementById('memo-overlay');
  if (ov) ov.classList.add('hidden');
}

// override編集（ダイヤ/出勤/退勤）の確定・リセット後、カレンダー本体＋開いているカードを再描画
function _calRefreshAfterEdit() {
  const reopenKey = _calCardOpenDateKey;
  renderCalendarTab();
  if (reopenKey) openCalDayCard(reopenKey, true);
}



// ===== 一覧表レンダリング =====

function renderIchiran() {
  const ICHIRAN = ICHIRAN_DATA;

  const today = new Date(); today.setHours(0,0,0,0);
  const todayDia = getDiaForDate(today);
  const todayDayType = getDayType(today);

  function typeBadgeHtml(type) {
    if (!type) return '';
    if (type === '公休' || type === '予備') return '';
    const map = { '中間': ['var(--c-mid-bg,#d4f0e3)','var(--c-mid-fg,#2d7a50)'], '手入': ['var(--c-te-bg,#ffe8c0)','var(--c-te-fg,#8a5500)'] };
    const [bg, col] = map[type] || ['var(--c-oth-bg,#eee)','var(--c-oth-fg,#555)'];
    return `<span class="ich-card-type-badge" style="background:${bg};color:${col}">${type}</span>`;
  }

  // ダイヤ番号から「次に回ってくる日付」を求めてDayTypeを返す
  function getDayTypeForDia(dia) {
    const start = getBaseDate(); start.setHours(0,0,0,0);
    const baseDia = getBaseDia();
    const cycle = getCycle();
    const todayDiff = Math.round((today - start) / 86400000);
    const todayDiaIdx = ((todayDiff + baseDia - 1) % cycle + cycle) % cycle; // 0-based
    const targetIdx = dia - 1; // 0-based
    const offset = (targetIdx - todayDiaIdx + cycle) % cycle;
    const nextDate = new Date(today);
    nextDate.setDate(nextDate.getDate() + offset);
    return getDayType(nextDate);
  }

  function previewHtml(d) {
    if (d.type === '公休') {
      return `<span class="pv-kyukyu">${d.label || '公休'}</span>`;
    }
    if (d.type === '予備') {
      return `<span class="pv-yobi">予備</span>`;
    }
    // 各ダイヤが次に回ってくる日の曜日でプレビュー表示
    const previewDayType = getDayTypeForDia(d.dia);
    const src = previewDayType === '土曜' ? d.doy : previewDayType === '日祝' ? d.nch : d.hei;
    if (!src || src.type === '公休') return `<span class="pv-kyukyu">${(src && src.label) || '公休'}</span>`;

    // 中間ダイヤ：前半・後半両方表示
    if ((d.type === '中間' || src.alt) && src.start2) {
      return `<span class="pv-time">${src.start||'—'}</span>〜<span class="pv-time">${src.taikin||'—'}</span> / <span class="pv-time">${src.start2}</span>〜<span class="pv-time">${src.taikin2||'—'}</span>`;
    }

    const t = src.start || src.start2 || '';
    return t ? `<span class="pv-time">${t}</span> 〜 <span class="pv-time">${src.taikin||src.taikin2||'—'}</span>` : '—';
  }

  function timeGridHtml(sd, isSecond) {
    if (!sd) return '<div class="ich-dow-kyukyu">公　休</div>';
    if (sd.type === '公休') return `<div class="ich-dow-kyukyu">${sd.label || '公　休'}</div>`;
    if (sd.yobi) return '<div class="ich-dow-yobi">予　備</div>';
    const st  = isSecond ? sd.start2   : sd.start;
    const tk  = isSecond ? sd.taikin2  : sd.taikin;
    const rs  = isSecond ? (sd.rosen2 || '') : (sd.rosen || '');

    const calcMode = SETTINGS.ichiranCalcMode;
    const s = SETTINGS;
    const wake   = s.wakeBeforeLeave   ?? 90;
    const leave  = s.leaveBeforeWork   ?? 60;
    const arrive = s.arriveBeforeStart ?? 30;
    const retMin = s.returnAfterEnd    ?? 10;

    let okVal, skVal, tcVal, ktVal;
    if (calcMode) {
      // 設定時間オフセットから計算
      const startMin = timeToMin(_convTime(st));
      const taikinMin = timeToMin(_convTime(tk));
      okVal = startMin !== null ? minToTime(startMin - wake)   : '—';
      skVal = startMin !== null ? minToTime(startMin - leave)  : '—';
      tcVal = startMin !== null ? minToTime(startMin - arrive) : '—';
      ktVal = taikinMin !== null ? minToTime(taikinMin + retMin) : '—';
    } else {
      // 従来：データそのまま
      const ok  = isSecond ? sd.okibo2   : sd.okibo;
      const sk  = isSecond ? sd.shukkin2 : sd.shukkin;
      const tc  = isSecond ? sd.tochaku2 : sd.tochaku;
      const kt  = isSecond ? sd.kitan2   : sd.kitan;
      okVal = ok || '—';
      skVal = sk || '—';
      tcVal = tc || '—';
      ktVal = kt || '—';
    }

    const row1 = [
      ['起床', okVal, ''],
      ['出社', skVal, ''],
      ['到着', tcVal, ''],
    ].filter(([lbl]) => {
      if (lbl==='起床') return SETTINGS.showOkibo;
      if (lbl==='出社') return SETTINGS.showShukkin;
      if (lbl==='到着') return SETTINGS.showTochaku;
      return true;
    });
    const row2 = [
      ['出勤', st||'—', 'start'],
      ['退勤', tk||'—', 'taikin'],
      ['帰宅', ktVal, ''],
    ].filter(([lbl]) => {
      if (lbl==='出勤') return SETTINGS.showShukkinTime;
      if (lbl==='退勤') return SETTINGS.showTaikinTime;
      if (lbl==='帰宅') return SETTINGS.showKikaku;
      return true;
    });
    const cell = ([lbl,val,cls]) =>
      `<div class="ich-time-cell"><div class="ich-time-cell-lbl">${lbl}</div><div class="ich-time-cell-val ${cls}">${val}</div></div>`;
    const row1Html = row1.length
      ? `<div class="ich-time-row" style="grid-template-columns:repeat(${row1.length},1fr)">${row1.map(cell).join('')}</div>` : '';
    const row2Html = row2.length
      ? `<div class="ich-time-row" style="grid-template-columns:repeat(${row2.length},1fr)">${row2.map(cell).join('')}</div>` : '';
    const row3Html = `<div class="ich-rosen-row3"><span class="ich-rosen-icon">🚌</span> ${rs||'—'}</div>`;
    return `<div class="ich-time-rows">${row1Html}${row2Html}${row3Html}</div>`;
  }

  function dowBlockHtml(label, cls, sd, isTodayDow, isMiddle, isNextDow) {
    const todayMark = isTodayDow ? '<span class="ich-dow-today-mark">TODAY</span>' : '';
    const nextCls = isNextDow ? (cls === 'doy' ? ' next-doy' : cls === 'nch' ? ' next-nch' : cls === 'hei' ? ' next-hei' : '') : '';
    if (isMiddle) {
      return `<div class="ich-dow-block ${cls}${nextCls}">
        <div class="ich-dow-header"><span class="ich-dow-header-label">${label}</span>${todayMark}</div>
        <div class="ich-middle-sep">${sd && sd.alt ? '▲ 通常' : '▲ 前半'}</div>
        ${timeGridHtml(sd, false)}
        <div class="ich-middle-sep">${sd && sd.alt ? '▼ ' + sd.alt : '▼ 後半'}</div>
        ${timeGridHtml(sd, true)}
      </div>`;
    }
    const inner = (!sd || sd.type === '公休')
      ? `<div class="ich-dow-kyukyu">${(sd && sd.label) || '公　休'}</div>`
      : timeGridHtml(sd, false);
    return `<div class="ich-dow-block ${cls}${nextCls}">
      <div class="ich-dow-header"><span class="ich-dow-header-label">${label}</span>${todayMark}</div>
      ${inner}
    </div>`;
  }

  let cards = '';
  for (const d of ICHIRAN) {
    const isToday = d.dia === todayDia;
    const isMiddle = d.type === '中間';
    const isKyukyu = d.type === '公休';
    const openDefault = isToday;

    const heiTodayDow = isToday && todayDayType === '平日';
    const doyTodayDow = isToday && todayDayType === '土曜';
    const nchTodayDow = isToday && todayDayType === '日祝';

    // 次回出番日の曜日でハイライトするブロックを決定
    const nextDayType = getDayTypeForDia(d.dia);
    const heiNextHighlight = nextDayType === '平日';
    const doyNextHighlight = nextDayType === '土曜';
    const nchNextHighlight = nextDayType === '日祝';

    const bodyHtml = isKyukyu
      ? `<div class="ich-card-body-inner"><div style="text-align:center;color:var(--c-kyu-ich,#e03a3a);font-weight:700;font-size:16px;padding:6px 0;letter-spacing:0.15em">公　　　休</div></div>`
      : (d.type === '予備')
      ? `<div class="ich-card-body-inner"><div style="text-align:center;color:var(--c-yobi-ich,#3a6e50);font-weight:700;font-size:16px;padding:6px 0">予　　　備</div></div>`
      : `<div class="ich-card-body-inner">
          ${dowBlockHtml('平日', 'hei', d.hei, heiTodayDow, isMiddle || !!(d.hei && d.hei.alt), heiNextHighlight)}
          ${dowBlockHtml('土曜', 'doy', d.doy, doyTodayDow, false, doyNextHighlight)}
          ${dowBlockHtml('日祝', 'nch', d.nch, nchTodayDow, false, nchNextHighlight)}
        </div>`;

    cards += `<div class="ich-card${isToday ? ' ich-card-today' : ''}${openDefault ? ' open' : ''}" id="ich-card-${d.dia}" onclick="toggleIchCard(${d.dia})">
      <div class="ich-card-header">
        <div class="ich-card-num">${d.dia}<div class="ich-card-num-sub">No.</div></div>
        <div class="ich-card-info">
          <div class="ich-card-badges">
            ${isToday ? '<span class="ich-card-today-badge">TODAY</span>' : ''}
            ${(isMiddle && nextDayType !== '平日') ? '' : typeBadgeHtml(d.type)}
          </div>
          <div class="ich-card-preview">${previewHtml(d)}</div>
        </div>
        <div class="ich-card-chevron">▼</div>
      </div>
      <div class="ich-card-body">${bodyHtml}</div>
    </div>`;
  }

  document.getElementById('view-ichiran').innerHTML = `
    <div class="section-label">📄 一覧表</div>
    <div class="ich-cards">${cards}</div>
  `;

}

function toggleIchCard(dia) {
  const el = document.getElementById('ich-card-' + dia);
  if (el) el.classList.toggle('open');
}

function renderSettings() {
  if (!_settingsDraft) _initSettingsDraft();
  const today = new Date(); today.setHours(0,0,0,0);
  const todayDia = getDiaForDate(today);
  const s = _settingsDraft;
  document.getElementById('view-settings').innerHTML = `
    <div class="section-label">⚙️ 設定</div>

    <div class="today-dia-display">
      今日のダイヤ番号：<strong>${todayDia}</strong>（${getCycle()}日サイクル）
    </div>

    <div class="save-msg" id="save-msg"></div>

    <!-- 1. 基本設定 -->
    <div class="settings-section">
      <div class="settings-title">📅 基本設定</div>
      <div class="settings-section-body">

      <div class="settings-row">
        <div class="settings-row-label">基準日</div>
        <input class="settings-input-date" type="date" id="set-date"
          value="${s.baseDate || '2026-10-01'}" onchange="markSettingsDirty()">
      </div>

      <div class="settings-row">
        <div>
          <div class="settings-row-label">基準日のダイヤ番号</div>
          <div class="settings-row-sub">1〜${getCycle()}の番号</div>
        </div>
        <div class="settings-input" id="set-dia" style="cursor:pointer;user-select:none"
          onclick="openDiaNumpadForSetting('dia')">${s.baseDia}</div>
      </div>
    </div>
    </div>

    <!-- 2. 時間計算設定 -->
    <div class="settings-section">
      <div class="settings-title">⏱️ 時間計算設定（出勤時間基準）</div>
      <div class="settings-section-body">

      <div class="settings-row">
        <div>
          <div class="settings-row-label">⏰ 起床</div>
          <div class="settings-row-sub" id="sub-wake">${(()=>{ const d=(s.wakeBeforeLeave??90)-(s.leaveBeforeWork??60); const h=Math.floor(d/60),m=d%60; return d>0?(h>0?`出社まで${h}時間${m>0?m+'分':''}`:`出社まで${m}分`):'出社まで－'; })()}</div>
        </div>
        <div class="hm-wrap">
          <input class="hm-input" type="tel" id="set-wake-h" inputmode="numeric" pattern="[0-9]*" value="${Math.floor((s.wakeBeforeLeave??90)/60)}" readonly onclick="openNumpad(this, document.getElementById('set-wake-m'), '起床 − 勤務開始前')"><span class="hm-unit">時間</span>
          <input class="hm-input" type="tel" id="set-wake-m" inputmode="numeric" pattern="[0-9]*" value="${(s.wakeBeforeLeave??90)%60}" readonly onclick="openNumpad(document.getElementById('set-wake-h'), this, '起床 − 勤務開始前')"><span class="hm-unit">分前</span>
        </div>
      </div>

      <div class="settings-row">
        <div>
          <div class="settings-row-label">🚙 出社（家を出る）</div>
          <div class="settings-row-sub" id="sub-leave">${(()=>{ const d=(s.leaveBeforeWork??60)-(s.arriveBeforeStart??30); const h=Math.floor(d/60),m=d%60; return d>0?(h>0?`到着まで${h}時間${m>0?m+'分':''}`:`到着まで${m}分`):'到着まで－'; })()}</div>
        </div>
        <div class="hm-wrap">
          <input class="hm-input" type="tel" id="set-leave-h" inputmode="numeric" pattern="[0-9]*" value="${Math.floor((s.leaveBeforeWork??60)/60)}" readonly onclick="openNumpad(this, document.getElementById('set-leave-m'), '出社 − 勤務開始前')"><span class="hm-unit">時間</span>
          <input class="hm-input" type="tel" id="set-leave-m" inputmode="numeric" pattern="[0-9]*" value="${(s.leaveBeforeWork??60)%60}" readonly onclick="openNumpad(document.getElementById('set-leave-h'), this, '出社 − 勤務開始前')"><span class="hm-unit">分前</span>
        </div>
      </div>

      <div class="settings-row">
        <div>
          <div class="settings-row-label">🏢 到着（会社）</div>
          <div class="settings-row-sub">出勤時間までの時間</div>
        </div>
        <div class="hm-wrap">
          <input class="hm-input" type="tel" id="set-arrive-h" inputmode="numeric" pattern="[0-9]*" value="${Math.floor((s.arriveBeforeStart??30)/60)}" readonly onclick="openNumpad(this, document.getElementById('set-arrive-m'), '到着 − 勤務開始前')"><span class="hm-unit">時間</span>
          <input class="hm-input" type="tel" id="set-arrive-m" inputmode="numeric" pattern="[0-9]*" value="${(s.arriveBeforeStart??30)%60}" readonly onclick="openNumpad(document.getElementById('set-arrive-h'), this, '到着 − 勤務開始前')"><span class="hm-unit">分前</span>
        </div>
      </div>

      <div class="settings-row">
        <div>
          <div class="settings-row-label">🏠 帰宅</div>
          <div class="settings-row-sub">退勤後、自宅に着くまでの時間</div>
        </div>
        <div class="hm-wrap">
          <input class="hm-input" type="tel" id="set-return-h" inputmode="numeric" pattern="[0-9]*" value="${Math.floor((s.returnAfterEnd??10)/60)}" readonly onclick="openNumpad(this, document.getElementById('set-return-m'), '帰宅 − 退勤後')"><span class="hm-unit">時間</span>
          <input class="hm-input" type="tel" id="set-return-m" inputmode="numeric" pattern="[0-9]*" value="${(s.returnAfterEnd??10)%60}" readonly onclick="openNumpad(document.getElementById('set-return-h'), this, '帰宅 − 退勤後')"><span class="hm-unit">分後</span>
        </div>
      </div>
      </div>
    </div>

    <!-- 3. 表示項目 -->
    <div class="settings-section">
      <div class="settings-title">👀 表示項目</div>
      <div class="settings-section-body">
        <div class="settings-row">
          <div>
            <div class="settings-row-label">表示項目設定を表示</div>
            <div class="settings-row-sub">カードに表示する時刻項目の選択</div>
          </div>
          <label class="toggle-wrap"><input type="checkbox" id="tog-displayItems" ${chk('showDisplayItems')} onchange="toggleDisplayItems()"><span class="toggle-slider"></span></label>
        </div>
        <div id="display-items-body" style="display:${s.showDisplayItems ? 'block' : 'none'}">
          <div class="settings-row">
            <span class="settings-row-label">⏰️ 起床時刻</span>
            <button class="item-mode-btn ${s.showOkibo ? 'item-mode-btn-on' : 'item-mode-btn-off'}" onclick="toggleItemBtn('showOkibo',this)">${s.showOkibo ? 'ON' : 'OFF'}</button>
          </div>
          <div class="settings-row">
            <span class="settings-row-label">🚙 出社時刻（家を出る）</span>
            <button class="item-mode-btn ${s.showShukkin ? 'item-mode-btn-on' : 'item-mode-btn-off'}" onclick="toggleItemBtn('showShukkin',this)">${s.showShukkin ? 'ON' : 'OFF'}</button>
          </div>
          <div class="settings-row">
            <span class="settings-row-label">🏢 到着時刻（会社）</span>
            <button class="item-mode-btn ${s.showTochaku ? 'item-mode-btn-on' : 'item-mode-btn-off'}" onclick="toggleItemBtn('showTochaku',this)">${s.showTochaku ? 'ON' : 'OFF'}</button>
          </div>
          <div class="settings-row">
            <span class="settings-row-label">🏠 帰宅時刻（家に到着）</span>
            <button class="item-mode-btn ${s.showKikaku ? 'item-mode-btn-on' : 'item-mode-btn-off'}" onclick="toggleItemBtn('showKikaku',this)">${s.showKikaku ? 'ON' : 'OFF'}</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. 特別指定日 -->
    <div class="settings-section">
      <div class="settings-title">📆 特別指定日</div>
      <div class="settings-section-body">
        <div class="settings-row">
          <div>
            <div class="settings-row-label">特別指定日設定を表示</div>
            <div class="settings-row-sub">毎年適用されるダイヤ変更ルール</div>
          </div>
          <label class="toggle-wrap"><input type="checkbox" id="tog-specialDays" ${chk('showSpecialDays')} onchange="toggleSpecialDays()"><span class="toggle-slider"></span></label>
        </div>
        <div id="special-days-body" style="display:${s.showSpecialDays ? 'block' : 'none'}">
          <div style="padding:8px 0 4px;display:flex;flex-direction:column;gap:6px" id="special-days-list">
            ${(()=>{
              const rules = s.specialDayRules || DEFAULT_SETTINGS.specialDayRules;
              return rules.map((r,i) => {
                const doyBg  = r.dayType==='土曜' ? 'rgba(60,130,220,0.18)' : 'var(--c-sd-off,rgba(255,255,255,0.5))';
                const nchBg  = r.dayType==='日祝' ? 'rgba(239,80,80,0.18)'   : 'var(--c-sd-off,rgba(255,255,255,0.5))';
                const doyCol = r.dayType==='土曜' ? 'var(--c-sd-doy,#1a50aa)' : '#aaa';
                const nchCol = r.dayType==='日祝' ? 'var(--c-sd-nch,#cc2020)' : '#aaa';
                return `<div style="display:flex;align-items:center;gap:8px;padding:6px 4px;border-bottom:1px solid var(--c-sd-bd,rgba(100,180,140,0.15))">
                  <select onchange="specialDayMonthChange(${i},this.value)" style="font-size:13px;font-weight:700;color:var(--c-sel-fg,#2d5a47);background:var(--c-sel-bg,linear-gradient(170deg,#e8f5ee,#d4ede0));border:1px solid var(--c-sel-bd,rgba(80,160,120,0.45));border-bottom:2px solid var(--c-sel-bd2,rgba(60,130,95,0.5));border-radius:8px;padding:5px 4px;font-family:inherit">
                    ${[1,2,3,4,5,6,7,8,9,10,11,12].map(m=>`<option value="${m}" ${m===r.month?'selected':''}>${m}月</option>`).join('')}
                  </select>
                  <select onchange="specialDayDayChange(${i},this.value)" style="font-size:13px;font-weight:700;color:var(--c-sel-fg,#2d5a47);background:var(--c-sel-bg,linear-gradient(170deg,#e8f5ee,#d4ede0));border:1px solid var(--c-sel-bd,rgba(80,160,120,0.45));border-bottom:2px solid var(--c-sel-bd2,rgba(60,130,95,0.5));border-radius:8px;padding:5px 4px;font-family:inherit">
                    ${Array.from({length:31},(_,k)=>k+1).map(d=>`<option value="${d}" ${d===r.day?'selected':''}>${d}日</option>`).join('')}
                  </select>
                  <div style="display:flex;gap:4px;flex:1">
                    <button onclick="specialDayTypeChange(${i},'土曜')" style="flex:1;font-size:11px;font-weight:700;padding:5px 4px;border-radius:8px;border:1px solid rgba(60,130,220,0.4);border-bottom:2px solid rgba(40,100,200,0.4);background:${doyBg};color:${doyCol};cursor:pointer;font-family:inherit">土曜</button>
                    <button onclick="specialDayTypeChange(${i},'日祝')" style="flex:1;font-size:11px;font-weight:700;padding:5px 4px;border-radius:8px;border:1px solid rgba(200,60,60,0.4);border-bottom:2px solid rgba(180,40,40,0.4);background:${nchBg};color:${nchCol};cursor:pointer;font-family:inherit">日祝</button>
                  </div>
                  <button onclick="specialDayDelete(${i})" style="font-size:14px;background:none;border:none;color:#f87171;cursor:pointer;padding:4px 6px;line-height:1">🗑️</button>
                </div>`;
              }).join('');
            })()}
          </div>
          <button onclick="specialDayAdd()" style="width:100%;margin-top:8px;padding:9px;background:var(--c-sel-bg,linear-gradient(170deg,#e8f5ee,#d4ede0));border:1px solid var(--c-sel-bd,rgba(80,160,120,0.45));border-bottom:2px solid var(--c-sel-bd2,rgba(60,130,95,0.5));border-radius:10px;font-size:13px;font-weight:700;color:var(--c-add-fg,#2d6e50);cursor:pointer;font-family:inherit">＋ 追加</button>
          <button onclick="specialDayReset()" style="width:100%;margin-top:6px;padding:7px;background:none;border:1px solid var(--c-rst-bd,rgba(100,180,140,0.3));border-radius:10px;font-size:11px;color:var(--c-rst-fg,#80aa92);cursor:pointer;font-family:inherit">🔁 初期値に戻す</button>
        </div>
      </div>
    </div>

    <!-- 5. 一覧表モード -->
    <div class="settings-section">
      <div class="settings-title">📋 一覧表モード</div>
      <div class="settings-section-body">
      <div class="settings-row">
        <div>
          <div class="settings-row-label">設定時間を反映した計算値を表示</div>
          <div class="settings-row-sub">OFFで従来表示（データ原本の時刻）</div>
        </div>
        <button id="btn-ichiranCalc" class="ichiran-mode-btn ${s.ichiranCalcMode ? 'ichiran-mode-btn-on' : 'ichiran-mode-btn-off'}" onclick="toggleIchiranBtn()">${s.ichiranCalcMode ? 'ON' : 'OFF'}</button>
      </div>
      </div>
    </div>

    <!-- 6. マスタデータ編集 -->
    <div class="settings-section">
      <div class="settings-title">🗂️ マスタデータ編集</div>
      <div class="settings-section-body">
        <div class="master-edit-toggle-row">
          <div>
            <div class="master-edit-toggle-label">ダイヤマスタを編集</div>
            <div class="master-edit-toggle-sub">時刻データを直接変更できます</div>
          </div>
          <label class="toggle-wrap">
            <input type="checkbox" id="tog-master-edit" onchange="toggleMasterEdit()">
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div id="master-edit-body" style="display:none">
          <div class="master-edit-body">
            <div class="master-sel-row">
              <span class="master-sel-label">ダイヤ</span>
              <button class="master-dia-btn" id="master-dia-btn" onclick="openMasterDiaNumpad()">1番</button>
            </div>
            <div class="master-teire-row" id="master-teire-row">
              <div>
                <div class="master-edit-toggle-label">🔧 手入バッジ</div>
                <div class="master-edit-toggle-sub">このダイヤに手入バッジを表示する</div>
              </div>
              <label class="toggle-wrap">
                <input type="checkbox" id="tog-teire" onchange="onTeireToggle()">
                <span class="toggle-slider"></span>
              </label>
            </div>
            <div class="master-sel-row">
              <span class="master-sel-label">曜日区分</span>
              <div class="master-dow-btns">
                <button class="master-dow-btn active" id="mdow-hei" onclick="selectMasterDow('hei')">平日</button>
                <button class="master-dow-btn" id="mdow-doy" onclick="selectMasterDow('doy')">土曜</button>
                <button class="master-dow-btn" id="mdow-nch" onclick="selectMasterDow('nch')">日祝</button>
              </div>
            </div>
            <div id="master-field-area"></div>
            <button class="save-btn" style="margin-top:4px" onclick="masterSaveConfirm()">💾 マスタデータを保存</button>
            <button class="master-reset-all-btn" onclick="masterResetAllConfirm()">🔄 起床・出社・到着・帰宅を全リセット</button>
            <button class="master-init-btn" onclick="masterInitConfirm()">🔁 マスタデータを初期値に戻す</button>
          </div>
        </div>
      </div>
    </div>

    <div class="app-version-footer">出勤管理 v${APP_VERSION}</div>

    <br>
  `;
  updateTimeDiffLabels();
  // マスタフォームが開いている場合は再描画
  if (document.getElementById('tog-master-edit')?.checked) {
    _refreshMasterDowBtns();
    _refreshMasterFields();
  }
}


// ===== 特別指定日ルール操作 =====
function _getSpecialRules() {
  return (_settingsDraft || SETTINGS).specialDayRules || DEFAULT_SETTINGS.specialDayRules.map(r=>Object.assign({},r));
}
function _saveSpecialRules(rules) {
  if (!_settingsDraft) return;
  _settingsDraft.specialDayRules = rules;
  renderSettings();
}
function specialDayMonthChange(i, val) {
  const rules = _getSpecialRules();
  rules[i].month = parseInt(val);
  _saveSpecialRules(rules);
  markSettingsDirty();
}
function specialDayDayChange(i, val) {
  const rules = _getSpecialRules();
  rules[i].day = parseInt(val);
  _saveSpecialRules(rules);
  markSettingsDirty();
}
function specialDayTypeChange(i, type) {
  const rules = _getSpecialRules();
  rules[i].dayType = type;
  _saveSpecialRules(rules);
  markSettingsDirty();
}
function specialDayDelete(i) {
  const rules = _getSpecialRules();
  rules.splice(i, 1);
  _saveSpecialRules(rules);
  markSettingsDirty();
}
function specialDayAdd() {
  const rules = _getSpecialRules();
  rules.push({ month:1, day:1, dayType:'日祝' });
  _saveSpecialRules(rules);
  markSettingsDirty();
}
function specialDayReset() {
  if (!_settingsDraft) return;
  _settingsDraft.specialDayRules = DEFAULT_SETTINGS.specialDayRules.map(r=>Object.assign({},r));
  renderSettings();
  markSettingsDirty();
}

function toggleSpecialDays() {
  if (!_settingsDraft) return;
  const checked = document.getElementById('tog-specialDays').checked;
  _settingsDraft.showSpecialDays = checked;
  const body = document.getElementById('special-days-body');
  if (body) body.style.display = checked ? 'block' : 'none';
}

function toggleDisplayItems() {
  if (!_settingsDraft) return;
  const checked = document.getElementById('tog-displayItems').checked;
  _settingsDraft.showDisplayItems = checked;
  const body = document.getElementById('display-items-body');
  if (body) body.style.display = checked ? 'block' : 'none';
}

function toggleItemBtn(key, btn) {
  if (!_settingsDraft) return;
  const newVal = !_settingsDraft[key];
  _settingsDraft[key] = newVal;
  btn.textContent = newVal ? 'ON' : 'OFF';
  btn.className = 'item-mode-btn ' + (newVal ? 'item-mode-btn-on' : 'item-mode-btn-off');
  markSettingsDirty();
}

function cancelSettings() {
  document.getElementById('cancel-confirm-overlay').classList.remove('hidden');
}
function cancelSettingsExecute() {
  document.getElementById('cancel-confirm-overlay').classList.add('hidden');
  _initSettingsDraft();
  renderSettings();
  clearSettingsDirty();
}

function markSettingsDirty() {
  const wrap = document.getElementById('apply-float-wrap');
  if (wrap) wrap.classList.add('visible');
}
function clearSettingsDirty() {
  const wrap = document.getElementById('apply-float-wrap');
  if (wrap) wrap.classList.remove('visible');
}

function applySettings() {
  if (!_settingsDraft) return;
  const dateVal  = document.getElementById('set-date').value;
  const dia      = parseInt(document.getElementById('set-dia').textContent);
  const cycle    = getCycle();
  const wake     = (parseInt(document.getElementById('set-wake-h').value)||0)*60   + (parseInt(document.getElementById('set-wake-m').value)||0);
  const leave    = (parseInt(document.getElementById('set-leave-h').value)||0)*60  + (parseInt(document.getElementById('set-leave-m').value)||0);
  const arrive   = (parseInt(document.getElementById('set-arrive-h').value)||0)*60 + (parseInt(document.getElementById('set-arrive-m').value)||0);
  const ret      = (parseInt(document.getElementById('set-return-h').value)||0)*60 + (parseInt(document.getElementById('set-return-m').value)||0);

  if (!dateVal || !dia || dia < 1 || dia > cycle || !cycle) {
    document.getElementById('save-msg').textContent = '⚠️ 入力値を確認してください';
    document.getElementById('save-msg').style.color = '#f87171';
    return;
  }

  // 時間オフセットの大小チェック: 全て0（未設定）か、0 < arrive < leave < wake の順であること
  const allZero = arrive === 0 && leave === 0 && wake === 0;
  if (!allZero && !(arrive > 0 && leave > arrive && wake > leave)) {
    showTimeErrorModal();
    return;
  }

  SETTINGS = {
    baseDate: dateVal, baseDia: dia, cycle: cycle,
    wakeBeforeLeave:   wake,
    leaveBeforeWork:   leave,
    arriveBeforeStart: arrive,
    returnAfterEnd:    ret,
    showOkibo:       _settingsDraft.showOkibo,
    showShukkin:     _settingsDraft.showShukkin,
    showTochaku:     _settingsDraft.showTochaku,
    showShukkinTime: _settingsDraft.showShukkinTime,
    showTaikinTime:  _settingsDraft.showTaikinTime,
    showKikaku:      _settingsDraft.showKikaku,
    ichiranCalcMode: SETTINGS.ichiranCalcMode,
    showSpecialDays:  _settingsDraft.showSpecialDays,
    showDisplayItems: _settingsDraft.showDisplayItems,
    specialDayRules:  _settingsDraft.specialDayRules || DEFAULT_SETTINGS.specialDayRules.map(r=>Object.assign({},r)),
  };
  saveSettings(SETTINGS);
  _settingsDraft = JSON.parse(JSON.stringify(SETTINGS));
  clearSettingsDirty();
  if (currentView === 'calendar') renderCalendarTab();
  renderSettings();
  document.getElementById('save-msg').textContent = '✅ 保存しました！';
  document.getElementById('save-msg').style.color = '#34d399';
  setTimeout(() => { const el = document.getElementById('save-msg'); if(el) el.textContent=''; }, 2000);
}


// ========== パスワードテンキー ==========
let _pwInput = '';
let _pwCallback = null;  // 認証成功時のコールバック
let _pwCancel = null;    // 取消時のコールバック

function getAppPassword() {
  return localStorage.getItem(STORAGE_PREFIX+'appPassword') || '0924';
}

let _pwSessionKey = null;

function openPwNumpad(title, onSuccess, onCancel, sessionKey) {
  if (sessionKey && sessionStorage.getItem('pwUnlocked_' + sessionKey) === '1') {
    if (onSuccess) onSuccess();
    return;
  }
  _pwSessionKey = sessionKey || null;
  _pwInput = '';
  _pwCallback = onSuccess || null;
  _pwCancel = onCancel || null;
  document.getElementById('pw-numpad-title').textContent = title || '🔒 パスワードを入力';
  _updatePwDots(false);
  document.getElementById('pw-numpad-overlay').classList.remove('hidden');
}

function _updatePwDots(isError) {
  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById('pw-dot-' + i);
    dot.classList.remove('filled', 'error');
    if (isError) {
      dot.classList.add('error');
    } else if (i < _pwInput.length) {
      dot.classList.add('filled');
    }
  }
}

function pwKey(k) {
  if (k === 'del') {
    if (_pwInput.length > 0) _pwInput = _pwInput.slice(0, -1);
    _updatePwDots(false);
    return;
  }
  if (_pwInput.length >= 4) return;
  _pwInput += k;
  _updatePwDots(false);
  if (_pwInput.length === 4) {
    const correct = getAppPassword();
    if (_pwInput === correct) {
      if (_pwSessionKey) sessionStorage.setItem('pwUnlocked_' + _pwSessionKey, '1');
      document.getElementById('pw-numpad-overlay').classList.add('hidden');
      _pwInput = '';
      if (_pwCallback) _pwCallback();
    } else {
      _updatePwDots(true);
      setTimeout(() => {
        _pwInput = '';
        _updatePwDots(false);
      }, 700);
    }
  }
}

function pwCancel() {
  document.getElementById('pw-numpad-overlay').classList.add('hidden');
  _pwInput = '';
  if (_pwCancel) _pwCancel();
}

// ========== マスタデータ編集 ==========
let MASTER_OVERRIDES = {};
try { MASTER_OVERRIDES = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'masterOverrides') || '{}'); } catch(e) {}
function saveMasterOverrides() {
  try { localStorage.setItem(STORAGE_PREFIX+'masterOverrides', JSON.stringify(MASTER_OVERRIDES)); } catch(e) {}
}

// ===== 手入フラグ管理 =====
// MASTER_OVERRIDES['teire_N'] = true → ダイヤNに手入バッジ
//                              = false → 手入バッジ消去（元々手入のダイヤも含む）


// フィールド定義（applyMasterOverrides より前に必要）
const _MASTER_FIELDS = [
  { key:'okibo',   label:'起床' },
  { key:'shukkin', label:'出社' },
  { key:'tochaku', label:'到着' },
  { key:'start',   label:'出勤' },
  { key:'taikin',  label:'退勤' },
  { key:'kitan',   label:'帰宅' },
  { key:'rosen',   label:'路線', isRosen: true },
];
const _MASTER_FIELDS2 = [
  { key:'okibo2',   label:'起床' },
  { key:'shukkin2', label:'出社' },
  { key:'tochaku2', label:'到着' },
  { key:'start2',   label:'出勤' },
  { key:'taikin2',  label:'退勤' },
  { key:'kitan2',   label:'帰宅' },
  { key:'rosen2',   label:'路線', isRosen: true },
];

// ===== マスタデータ上書き適用 =====
function applyMasterOverrides() {
  // まずICHIRAN_DATAを元データに完全リセット
  _ICHIRAN_DATA_ORIG.forEach((orig, i) => {
    ICHIRAN_DATA[i].type = orig.type;
    ['hei','doy','nch'].forEach(dow => {
      if (orig[dow] && ICHIRAN_DATA[i][dow]) {
        // 元データのキーをすべて復元
        Object.keys(orig[dow]).forEach(k => {
          ICHIRAN_DATA[i][dow][k] = orig[dow][k];
        });
        // 元データにないキーを削除（上書きで増えたキーを消す）
        Object.keys(ICHIRAN_DATA[i][dow]).forEach(k => {
          if (orig[dow][k] === undefined) delete ICHIRAN_DATA[i][dow][k];
        });
      }
    });
  });

  // MASTER_OVERRIDESを上から適用
  for (const key of Object.keys(MASTER_OVERRIDES)) {
    const m = key.match(/^dia_(\d+)_(hei|doy|nch)$/);
    if (!m) continue;
    const dia = parseInt(m[1]), dow = m[2];
    const entry = ICHIRAN_DATA.find(r => r.dia === dia);
    if (!entry) continue;
    const override = MASTER_OVERRIDES[key];
    const row = entry[dow];
    if (!row || row.yobi || row.type === '公休') continue;

    // 中間/通常フラグを適用
    if (override._isMiddle !== undefined && dow === 'hei' && !row.alt) {
      entry.type = override._isMiddle ? '中間' : '';
      if (!override._isMiddle) {
        _MASTER_FIELDS2.forEach(f => { delete row[f.key]; });
      }
    }
    // 時刻フィールドを上書き
    Object.keys(override).forEach(k => {
      if (k !== '_isMiddle' && override[k] !== '') row[k] = override[k];
    });
  }
}
applyMasterOverrides();

// 編集中の状態
let _mDia = 1;
let _mDow = 'hei';
let _mEdits = {}; // { okibo:"4:20", shukkin:"5:50", ... } 編集中の一時データ

function toggleMasterEdit() {
  const on = document.getElementById('tog-master-edit').checked;
  if (on) {
    // ONにする時はパスワード確認
    document.getElementById('tog-master-edit').checked = false; // 一旦戻す
    openPwNumpad('🔒 マスタデータ編集',
      () => {
        document.getElementById('tog-master-edit').checked = true;
        document.getElementById('master-edit-body').style.display = '';
        _mDia = 1;
        _mDow = 'hei';
        document.getElementById('master-dia-btn').textContent = _mDia + '番';
        _refreshMasterDowBtns();
        _refreshTeireSwitch();
        _refreshMasterFields();
      },
      () => {},
      'master'
    );
  } else {
    // OFFは即時
    document.getElementById('master-edit-body').style.display = 'none';
  }
}

// 手入スイッチのUI更新（ダイヤ切替時に呼ぶ）
function _refreshTeireSwitch() {
  const cb = document.getElementById('tog-teire');
  if (!cb) return;
  const entry = ICHIRAN_DATA.find(r => r.dia === _mDia);
  const baseIsTeire = entry && entry.type === '手入';
  const flagKey = 'teire_' + _mDia;
  // フラグあり→フラグ値、フラグなし→元データのtype
  let isTeire;
  if (MASTER_OVERRIDES[flagKey] !== undefined) {
    isTeire = MASTER_OVERRIDES[flagKey];
  } else {
    isTeire = baseIsTeire;
  }
  cb.checked = isTeire;
}

// 手入スイッチON/OFF → 即時保存（確認不要・ダイヤ単位の単純フラグ）
function onTeireToggle() {
  const isTeire = document.getElementById('tog-teire').checked;
  const flagKey = 'teire_' + _mDia;
  const entry = ICHIRAN_DATA.find(r => r.dia === _mDia);
  const baseIsTeire = entry && entry.type === '手入';

  if (isTeire === baseIsTeire) {
    // 元データと同じ→フラグ不要なので削除
    delete MASTER_OVERRIDES[flagKey];
  } else {
    MASTER_OVERRIDES[flagKey] = isTeire;
  }
  saveMasterOverrides();
  if (currentView === 'calendar') renderCalendarTab();
  if (currentView === 'ichiran') renderIchiran();
}

function selectMasterDow(dow) {
  _mDow = dow;
  _refreshMasterDowBtns();
  _refreshMasterFields();
}

function _refreshMasterDowBtns() {
  ['hei','doy','nch'].forEach(d => {
    const btn = document.getElementById('mdow-' + d);
    if (btn) btn.classList.toggle('active', d === _mDow);
  });
}

// フィールド定義（中間ダイヤは前半・後半あり）


// 編集中の「中間ダイヤとして扱うか」フラグ（スイッチ状態）
let _mIsMiddle = false;

function _refreshMasterFields() {
  const area = document.getElementById('master-field-area');
  if (!area) return;
  const entry = ICHIRAN_DATA.find(r => r.dia === _mDia);
  if (!entry) { area.innerHTML = '<div class="master-no-data">ダイヤが見つかりません</div>'; return; }

  // 公休・予備の場合
  if (entry.type === '公休') { area.innerHTML = `<div class="master-no-data">🏖️ ${entry.label || '公休'}ダイヤ（編集不可）</div>`; return; }
  if (entry.type === '予備') { area.innerHTML = '<div class="master-no-data">📋 予備ダイヤ（編集不可）</div>'; return; }

  const row = entry[_mDow];
  if (!row) { area.innerHTML = '<div class="master-no-data">データなし</div>'; return; }
  if (row.type === '公休') { area.innerHTML = `<div class="master-no-data">🏖️ この曜日は${row.label || '公休'}（編集不可）</div>`; return; }
  if (row.yobi) { area.innerHTML = '<div class="master-no-data">📋 この曜日は予備（編集不可）</div>'; return; }

  // 初期値を _mEdits に読み込む
  const storeKey = 'dia_' + _mDia + '_' + _mDow;
  const savedOver = MASTER_OVERRIDES[storeKey] || {};

  // 中間ダイヤかどうか：保存データ優先 → 元データで判定
  const baseIsMiddle = row.okibo2 !== undefined;
  // savedOverに_isMiddleフラグがあればそれを使う、なければ元データ
  if (savedOver._isMiddle !== undefined) {
    _mIsMiddle = savedOver._isMiddle;
  } else {
    _mIsMiddle = baseIsMiddle;
  }

  _mEdits = {};
  const allFields = [..._MASTER_FIELDS, ...(_mIsMiddle ? _MASTER_FIELDS2 : [])];
  allFields.forEach(f => {
    _mEdits[f.key] = savedOver[f.key] !== undefined ? savedOver[f.key] : (row[f.key] || '');
  });

  // 平日のみ切り替えスイッチを表示
  const showTypeSwitch = (_mDow === 'hei' && !row.alt);
  area.innerHTML = _buildMasterFieldsHtml(row, _mIsMiddle, showTypeSwitch);
}

function _buildMasterFieldsHtml(row, isMiddle, showTypeSwitch) {
  function fieldRow(f) {
    const val = _mEdits[f.key] !== undefined ? _mEdits[f.key] : (row[f.key] || '');
    if (f.isRosen) {
      return `<div class="master-field-row">
        <span class="master-field-lbl">🚌 ${f.label}</span>
        <input class="master-rosen-input" id="mf-${f.key}" value="${val}" placeholder="路線名">
      </div>`;
    }
    return `<div class="master-field-row">
      <span class="master-field-lbl">${f.label}</span>
      <button class="master-field-val" id="mf-${f.key}" onclick="openMasterTimeNumpad('${f.key}','${f.label}')">${val || '—'}</button>
    </div>`;
  }

  const typeSwitchHtml = showTypeSwitch ? `
    <div class="master-shift-type-row">
      <div>
        <div class="master-shift-type-label">勤務タイプ</div>
      </div>
      <div class="master-shift-type-toggle">
        <span class="master-shift-type-sw">通常</span>
        <label class="toggle-wrap" style="width:44px;height:26px">
          <input type="checkbox" id="tog-shift-type" ${isMiddle ? 'checked' : ''} onchange="toggleShiftType()">
          <span class="toggle-slider"></span>
        </label>
        <span class="master-shift-type-sw">中間</span>
      </div>
      <span class="master-shift-type-badge ${isMiddle ? 'middle' : ''}" id="shift-type-badge">
        ${isMiddle ? '中間ダイヤ' : '通常ダイヤ'}
      </span>
    </div>` : '';

  if (!isMiddle) {
    return `<div class="master-field-grid">
      ${typeSwitchHtml}
      ${_MASTER_FIELDS.map(fieldRow).join('')}
    </div>`;
  }
  return `<div class="master-field-grid">
    ${typeSwitchHtml}
    <div class="master-field-half-label">${row.alt ? '▲ 通常' : '▲ 前半'}</div>
    ${_MASTER_FIELDS.map(fieldRow).join('')}
    <div class="master-field-half-label" style="margin-top:6px">${row.alt ? '▼ ' + row.alt : '▼ 後半'}</div>
    ${_MASTER_FIELDS2.map(fieldRow).join('')}
  </div>`;
}

// 通常/中間スイッチ切り替え
function toggleShiftType() {
  // 現在のrosen入力値を先に保存
  ['rosen','rosen2'].forEach(k => {
    const el = document.getElementById('mf-' + k);
    if (el && el.tagName === 'INPUT') _mEdits[k] = el.value;
  });

  _mIsMiddle = document.getElementById('tog-shift-type').checked;

  // 中間→通常：後半フィールドをクリア
  if (!_mIsMiddle) {
    _MASTER_FIELDS2.forEach(f => { _mEdits[f.key] = ''; });
  }
  // 通常→中間：後半フィールドが空なら前半をコピーして初期値に
  if (_mIsMiddle) {
    _MASTER_FIELDS2.forEach((f, i) => {
      if (!_mEdits[f.key]) {
        const f1 = _MASTER_FIELDS[i];
        _mEdits[f.key] = _mEdits[f1.key] || '';
      }
    });
  }

  const entry = ICHIRAN_DATA.find(r => r.dia === _mDia);
  const row = entry ? entry[_mDow] : {};
  const showTypeSwitch = (_mDow === 'hei');
  const area = document.getElementById('master-field-area');
  if (area) area.innerHTML = _buildMasterFieldsHtml(row || {}, _mIsMiddle, showTypeSwitch);
}

// ダイヤ番号選択（既存の diaNumpad を再利用）
function openMasterDiaNumpad() {
  diaNumpadMode = 'master';
  diaNumpadVal = String(_mDia);
  document.getElementById('dia-numpad-title').textContent = '編集するダイヤ番号';
  document.getElementById('dia-numpad-date').textContent = '1〜' + getCycle() + ' の範囲で入力';
  document.getElementById('dia-numpad-reset').style.display = 'none';
  document.getElementById('dia-numpad-hint').style.display = 'none';
  document.getElementById('dia-numpad-display').textContent = diaNumpadVal;
  document.getElementById('dia-numpad-overlay').classList.remove('hidden');
}


// マスタ時刻テンキー
let _mtField = null, _mtLabel = '', _mtSeg = 'h', _mtH = '0', _mtM = '00';

function openMasterTimeNumpad(fieldKey, label) {
  _mtField = fieldKey;
  _mtLabel = label;
  const cur = _mEdits[fieldKey] || '';
  // "HH:MM" or "24:xx" 形式を解析
  if (cur && cur !== '—') {
    const parts = cur.split(':');
    _mtH = String(parseInt(parts[0]) || 0);
    _mtM = String(parseInt(parts[1]) || 0).padStart(2,'0');
  } else {
    _mtH = '0'; _mtM = '00';
  }
  _mtSeg = 'h';
  document.getElementById('mt-np-field').textContent = label;
  _mtUpdateDisplay();
  _mtSelectSeg('h');
  document.getElementById('mt-np-overlay').classList.remove('hidden');
}
function _mtSelectSeg(seg) {
  _mtSeg = seg;
  document.getElementById('mt-np-seg-h').classList.toggle('active', seg === 'h');
  document.getElementById('mt-np-seg-m').classList.toggle('active', seg === 'm');
}
function _mtUpdateDisplay() {
  document.getElementById('mt-np-h-val').textContent = _mtH || '0';
  document.getElementById('mt-np-m-val').textContent = (_mtM || '0').padStart(2,'0');
}
function mtKey(k) {
  if (_mtSeg === 'h') {
    if (k === 'C') { _mtH = ''; }
    else if (k === 'del') { _mtH = _mtH.length > 1 ? _mtH.slice(0,-1) : ''; }
    else { const n = _mtH === '' ? k : _mtH + k; _mtH = n.length > 2 ? n.slice(-2) : n; }
  } else {
    if (k === 'C') { _mtM = ''; }
    else if (k === 'del') { _mtM = _mtM.length > 1 ? _mtM.slice(0,-1) : ''; }
    else {
      const n = (_mtM === '' || _mtM === '0') ? k : _mtM + k;
      let v = parseInt(n); if (v > 59) v = 59; _mtM = String(v);
    }
  }
  _mtUpdateDisplay();
}
function mtCancel() { document.getElementById('mt-np-overlay').classList.add('hidden'); }
function mtOk() {
  const h = parseInt(_mtH) || 0;
  const m = parseInt(_mtM) || 0;
  const timeStr = h + ':' + String(m).padStart(2,'0');
  _mEdits[_mtField] = timeStr;
  // ボタンの表示を更新
  const btn = document.getElementById('mf-' + _mtField);
  if (btn) btn.textContent = timeStr;
  document.getElementById('mt-np-overlay').classList.add('hidden');
}

// 保存ボタン → 確認ダイアログ
function masterSaveConfirm() {
  // 路線inputの値を _mEdits に取り込む
  ['rosen','rosen2'].forEach(k => {
    const el = document.getElementById('mf-' + k);
    if (el && el.tagName === 'INPUT') _mEdits[k] = el.value;
  });
  const entry = ICHIRAN_DATA.find(r => r.dia === _mDia);
  if (!entry) return;
  const row = entry[_mDow];
  if (!row || row.type === '公休' || row.yobi || entry.type === '公休' || entry.type === '予備') return;

  const dowLabel = { hei:'平日', doy:'土曜', nch:'日祝' }[_mDow];
  document.getElementById('master-confirm-info').textContent =
    'ダイヤ ' + _mDia + '番 ／ ' + dowLabel;
  document.getElementById('master-confirm-overlay').classList.remove('hidden');
}
function masterConfirmCancel() {
  document.getElementById('master-confirm-overlay').classList.add('hidden');
}
function masterConfirmOk() {
  // 路線inputの値を再度取り込む
  ['rosen','rosen2'].forEach(k => {
    const el = document.getElementById('mf-' + k);
    if (el && el.tagName === 'INPUT') _mEdits[k] = el.value;
  });
  const storeKey = 'dia_' + _mDia + '_' + _mDow;

  // 保存データを構築
  const cleaned = { _isMiddle: _mIsMiddle };
  Object.keys(_mEdits).forEach(k => {
    if (_mIsMiddle) {
      if (_mEdits[k] !== '') cleaned[k] = _mEdits[k];
    } else {
      const is2nd = _MASTER_FIELDS2.some(f => f.key === k);
      if (!is2nd && _mEdits[k] !== '') cleaned[k] = _mEdits[k];
    }
  });
  MASTER_OVERRIDES[storeKey] = cleaned;
  saveMasterOverrides();

  // ICHIRAN_DATAをリセット＋再適用（直接書き換えはしない）
  applyMasterOverrides();

  document.getElementById('master-confirm-overlay').classList.add('hidden');
  const msg = document.getElementById('save-msg');
  if (msg) {
    const dowLabel = { hei:'平日', doy:'土曜', nch:'日祝' }[_mDow];
    const _savedRow = (ICHIRAN_DATA.find(r => r.dia === _mDia) || {})[_mDow];
    const typeLabel = (_mDow === 'hei') ? '（' + (_savedRow && _savedRow.alt ? '通常＋' + _savedRow.alt : (_mIsMiddle ? '中間' : '通常')) + '）' : '';
    msg.textContent = '✅ ダイヤ' + _mDia + '番（' + dowLabel + typeLabel + '）を保存しました';
    msg.style.color = '#34d399';
    setTimeout(() => { if (msg) msg.textContent = ''; }, 2500);
  }
  if (currentView === 'calendar') renderCalendarTab();
  if (currentView === 'ichiran') renderIchiran();
}

// ===== マスタデータ初期化 =====
function masterInitConfirm() {
  document.getElementById('master-init-confirm-overlay').classList.remove('hidden');
}
function masterInitCancel() {
  document.getElementById('master-init-confirm-overlay').classList.add('hidden');
}
function masterInitExecute() {
  // masterOverridesをlocalStorageから完全削除
  localStorage.removeItem(STORAGE_PREFIX+'masterOverrides');
  MASTER_OVERRIDES = {};
  // ICHIRAN_DATAを元データに完全リセット
  applyMasterOverrides();
  document.getElementById('master-init-confirm-overlay').classList.add('hidden');
  _refreshMasterFields();
  const msg = document.getElementById('save-msg');
  if (msg) {
    msg.textContent = '🔁 マスタデータを初期値に戻しました';
    msg.style.color = '#818cf8';
    setTimeout(() => { if (msg) msg.textContent = ''; }, 3000);
  }
  if (currentView === 'calendar') renderCalendarTab();
  if (currentView === 'ichiran') renderIchiran();
}

// ===== マスタデータ全削除 =====
// リセット対象フィールド（出勤・退勤・路線 以外を 00:00 にする）
const _MASTER_RESET_FIELDS = ['okibo','shukkin','tochaku','kitan','okibo2','shukkin2','tochaku2','kitan2'];

function masterResetAllConfirm() {
  document.getElementById('master-reset-confirm-overlay').classList.remove('hidden');
}
function masterResetAllCancel() {
  document.getElementById('master-reset-confirm-overlay').classList.add('hidden');
}
function masterResetAllExecute() {
  // リセット前に自動バックアップを保存
  const now = new Date();
  const fname = `出勤管理_バックアップ_${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}_${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}.json`;
  const backupData = {
    version: 1,
    appId: STORAGE_PREFIX,
    savedAt: now.toISOString(),
    shiftSettings:       localStorage.getItem(STORAGE_PREFIX+'shiftSettings')       || null,
    diaOverrides:        localStorage.getItem(STORAGE_PREFIX+'diaOverrides')        || null,
    shukkinOverrides:    localStorage.getItem(STORAGE_PREFIX+'shukkinOverrides')    || null,
    taikinOverrides:     localStorage.getItem(STORAGE_PREFIX+'taikinOverrides')     || null,
    specialDayOverrides: localStorage.getItem(STORAGE_PREFIX+'specialDayOverrides') || null,
    masterOverrides:     localStorage.getItem(STORAGE_PREFIX+'masterOverrides')     || null,
    warningSuppressed:   localStorage.getItem(STORAGE_PREFIX+'warningSuppressed')   || null,
    kyukyuNgOverrides:   localStorage.getItem(STORAGE_PREFIX+'kyukyuNgOverrides')   || null,
    altOverrides:        localStorage.getItem(STORAGE_PREFIX+'altOverrides')        || null,
    memos:               localStorage.getItem(STORAGE_PREFIX+'memos')               || null,
  };
  const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = fname; a.click();
  URL.revokeObjectURL(url);
  // 全ダイヤ×全曜日をループして対象フィールドを 00:00 で上書き
  ICHIRAN_DATA.forEach(entry => {
    if (entry.type === '公休' || entry.type === '予備') return;
    ['hei','doy','nch'].forEach(dow => {
      const row = entry[dow];
      if (!row || row.yobi || row.type === '公休') return;
      const storeKey = 'dia_' + entry.dia + '_' + dow;
      if (!MASTER_OVERRIDES[storeKey]) MASTER_OVERRIDES[storeKey] = {};
      const ov = MASTER_OVERRIDES[storeKey];
      // 対象フィールドを 00:00 で上書き（元データにあるフィールドのみ）
      _MASTER_RESET_FIELDS.forEach(k => {
        if (row[k] !== undefined || ov[k] !== undefined) {
          ov[k] = '00:00';
        }
      });
    });
  });
  saveMasterOverrides();

  // ICHIRAN_DATAをリセット＋再適用
  applyMasterOverrides();

  document.getElementById('master-reset-confirm-overlay').classList.add('hidden');
  _refreshMasterFields();

  const msg = document.getElementById('save-msg');
  if (msg) {
    msg.textContent = '🔄 起床・出社・到着・帰宅を 00:00 にリセットしました';
    msg.style.color = '#f87171';
    setTimeout(() => { if (msg) msg.textContent = ''; }, 3000);
  }
  if (currentView === 'calendar') renderCalendarTab();
  if (currentView === 'ichiran') renderIchiran();
}

// ========== パスワード付きトグル（一覧表モード用） ==========
function toggleIchiranBtn() {
  const btn = document.getElementById('btn-ichiranCalc');
  if (!btn) return;
  const currentVal = SETTINGS.ichiranCalcMode;
  const newVal = !currentVal;
  openPwNumpad('一覧表モード 切替',
    function() {
      SETTINGS.ichiranCalcMode = newVal;
      saveSettings(SETTINGS);
      // _settingsDraftにも同期
      if (_settingsDraft) _settingsDraft.ichiranCalcMode = newVal;
      btn.textContent = newVal ? 'ON' : 'OFF';
      btn.className = 'ichiran-mode-btn ' + (newVal ? 'ichiran-mode-btn-on' : 'ichiran-mode-btn-off');
      if (currentView === 'ichiran') renderIchiran();
    },
    function() {},
    'ichiran'
  );
}


// ========== ファイル保存・読込 ==========
function makeExportName() {
  const now = new Date();
  return `出勤管理_${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}_${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}.json`;
}
function openSaveModal() {
  document.getElementById('save-filename').textContent = makeExportName();
  document.getElementById('save-modal').classList.remove('hidden');
}
function closeSaveModal() {
  document.getElementById('save-modal').classList.add('hidden');
}
async function doExport() {
  const now = new Date();
  const fname = document.getElementById('save-filename').textContent || makeExportName();
  closeSaveModal();
  const appData = {
    version: 1,
    appId: STORAGE_PREFIX,
    savedAt: now.toISOString(),
    shiftSettings:       localStorage.getItem(STORAGE_PREFIX+'shiftSettings')       || null,
    diaOverrides:        localStorage.getItem(STORAGE_PREFIX+'diaOverrides')        || null,
    shukkinOverrides:    localStorage.getItem(STORAGE_PREFIX+'shukkinOverrides')    || null,
    taikinOverrides:     localStorage.getItem(STORAGE_PREFIX+'taikinOverrides')     || null,
    specialDayOverrides: localStorage.getItem(STORAGE_PREFIX+'specialDayOverrides') || null,
    warningSuppressed:   localStorage.getItem(STORAGE_PREFIX+'warningSuppressed')   || null,
    masterOverrides:     localStorage.getItem(STORAGE_PREFIX+'masterOverrides')     || null,
    kyukyuNgOverrides:   localStorage.getItem(STORAGE_PREFIX+'kyukyuNgOverrides')   || null,
    altOverrides:        localStorage.getItem(STORAGE_PREFIX+'altOverrides')        || null,
    memos:               localStorage.getItem(STORAGE_PREFIX+'memos')               || null,
  };
  const json = JSON.stringify(appData, null, 2);

  // ダウンロードフォルダへ直接保存
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fname;
  a.click();
  URL.revokeObjectURL(url);
}

async function loadAppFromFile() {
  // showOpenFilePicker対応ブラウザ（Chrome等・HTTPS環境）→ 保存先を選べる
  if (window.showOpenFilePicker) {
    try {
      const [fh] = await window.showOpenFilePicker({
        types: [{ description: 'JSONファイル', accept: { 'application/json': ['.json'] } }],
        multiple: false
      });
      const file = await fh.getFile();
      const text = await file.text();
      _confirmImport(text, file.name);
      return;
    } catch(err) {
      if (err.name === 'AbortError') return; // キャンセルは何もしない
      // フォールバックへ
    }
  }

  // フォールバック（input[type=file]経由）
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.onchange = function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
      _confirmImport(ev.target.result, file.name);
    };
    reader.readAsText(file);
  };
  input.click();
}

// 読込前の確認。対象外・壊れたファイルは確認を出さず、_applyImport側のエラー表示に回す
let _pendingImport = null;
function _confirmImport(text, fname) {
  let data = null;
  try { data = JSON.parse(text); } catch(e) {}
  if (!data || data.appId !== STORAGE_PREFIX) { _applyImport(text, fname); return; }
  _pendingImport = { text, fname };
  document.getElementById('load-filename').textContent = fname || '';
  document.getElementById('load-modal').classList.remove('hidden');
}
function closeLoadModal() {
  _pendingImport = null;
  document.getElementById('load-modal').classList.add('hidden');
}
function confirmImport() {
  const p = _pendingImport;
  closeLoadModal();
  if (p) _applyImport(p.text, p.fname);
}

function _applyImport(text, fname) {
  try {
    const data = JSON.parse(text);
    // 改正版アプリ間でのバックアップ混入を完全ブロック（appIdが無い＝旧形式、または他改正版のappId）
    if (data.appId !== STORAGE_PREFIX) {
      alert('⚠️ このファイルは今のアプリ用のバックアップではないため読み込めません。\n（改正前や別バージョンのアプリで保存したファイルは、そのアプリ側で開いてください）');
      return;
    }
    if (data.shiftSettings)     localStorage.setItem(STORAGE_PREFIX+'shiftSettings',     data.shiftSettings);
    if (data.diaOverrides)      localStorage.setItem(STORAGE_PREFIX+'diaOverrides',      data.diaOverrides);
    if (data.shukkinOverrides)  localStorage.setItem(STORAGE_PREFIX+'shukkinOverrides',  data.shukkinOverrides);
    if (data.warningSuppressed) localStorage.setItem(STORAGE_PREFIX+'warningSuppressed', data.warningSuppressed);
    // masterOverrides: null でも '{}' で上書きしてリセット状態を確実に反映
    localStorage.setItem(STORAGE_PREFIX+'masterOverrides', data.masterOverrides || '{}');
    localStorage.setItem(STORAGE_PREFIX+'taikinOverrides', data.taikinOverrides || '{}');
    localStorage.setItem(STORAGE_PREFIX+'specialDayOverrides', data.specialDayOverrides || '{}');
    localStorage.setItem(STORAGE_PREFIX+'kyukyuNgOverrides', data.kyukyuNgOverrides || '{}');
    localStorage.setItem(STORAGE_PREFIX+'altOverrides', data.altOverrides || '{}');
    localStorage.setItem(STORAGE_PREFIX+'memos', data.memos || '{}');

    // データ再読み込み
    SETTINGS = loadSettings();
    try { DIA_OVERRIDES        = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'diaOverrides') || '{}'); } catch(e) { DIA_OVERRIDES = {}; }
    try { SHUKKIN_OVERRIDES    = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'shukkinOverrides') || '{}'); } catch(e) { SHUKKIN_OVERRIDES = {}; }
    try { MASTER_OVERRIDES     = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'masterOverrides') || '{}'); } catch(e) { MASTER_OVERRIDES = {}; }
    try { TAIKIN_OVERRIDES     = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'taikinOverrides') || '{}'); } catch(e) { TAIKIN_OVERRIDES = {}; }
    try { SPECIAL_DAY_OVERRIDES = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'specialDayOverrides') || '{}'); } catch(e) { SPECIAL_DAY_OVERRIDES = {}; }
    try { KYUKYU_NG_OVERRIDES  = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'kyukyuNgOverrides') || '{}'); } catch(e) { KYUKYU_NG_OVERRIDES = {}; }
    try { ALT_OVERRIDES        = JSON.parse(localStorage.getItem(STORAGE_PREFIX+'altOverrides') || '{}'); } catch(e) { ALT_OVERRIDES = {}; }
    MEMOS = _loadMemos();
    applyMasterOverrides();
    if (currentView === 'calendar') renderCalendarTab();
    if (currentView === 'ichiran') renderIchiran();
    if (currentView === 'settings') renderSettings();
    alert('📂 読込完了しました！\nファイル: ' + (fname || ''));
  } catch(err) {
    alert('⚠️ 読込エラー: ファイル形式が正しくありません');
  }
}

// ========== 起動時警告 ==========
function checkDefaultWarning() {
  const settingsAreDefault = isDefaultSettings(SETTINGS);
  if (!settingsAreDefault) return; // 設定済みなら何もしない

  // デフォルト値のまま：
  // 同一セッション内で既にOKを押した場合はスキップ（ページリロード等）
  if (sessionStorage.getItem('warningShownThisSession')) return;

  showDefaultWarning();
}

function showDefaultWarning() {
  const overlay = document.getElementById('default-warning-overlay');
  if (overlay) overlay.classList.remove('hidden');
}

function showTimeErrorModal() {
  document.getElementById('time-error-overlay').classList.remove('hidden');
}

function closeDefaultWarning() {
  const overlay = document.getElementById('default-warning-overlay');
  if (overlay) overlay.classList.add('hidden');
  // 同一セッション内で再表示しないようにフラグをセット
  sessionStorage.setItem('warningShownThisSession', '1');
}

function updateClock() {
  const now = new Date();
  document.getElementById('headerDate').textContent = now.toLocaleDateString('ja-JP', { year:'numeric', month:'long', day:'numeric', weekday:'short' });
}

// テンキーダイアログ制御
let numpadTargetH = null;  // 時間inputEl
let numpadTargetM = null;  // 分inputEl
let numpadSeg = 'h';       // 現在編集中: 'h' or 'm'
let numpadValH = '0';
let numpadValM = '00';
// true の間は、最初の数字キー入力で「表示中の値」を消してから新規入力を開始する
let numpadFreshH = true, numpadFreshM = true;

function openNumpad(hInput, mInput, title) {
  numpadTargetH = hInput;
  numpadTargetM = mInput;
  numpadValH = hInput.value || '0';
  numpadValM = String(parseInt(mInput.value) || 0).padStart(2, '0');
  numpadSeg = 'h';
  numpadFreshH = true;
  numpadFreshM = true;
  document.getElementById('numpad-title').textContent = title || '時間を設定';
  updateNumpadDisplay();
  selectSeg('h');
  document.getElementById('numpad-overlay').classList.remove('hidden');
  // スマホキーボードを抑止
  hInput.blur(); mInput.blur();
}

function selectSeg(seg) {
  if (numpadSeg === 'h' && (numpadValH === '' || numpadValH === undefined)) numpadValH = '0';
  if (numpadSeg === 'm' && (numpadValM === '' || numpadValM === undefined)) numpadValM = '0';
  numpadSeg = seg;
  updateNumpadDisplay();
  document.getElementById('seg-h').classList.toggle('active', seg === 'h');
  document.getElementById('seg-m').classList.toggle('active', seg === 'm');
}

function updateNumpadDisplay() {
  document.getElementById('seg-h-val').textContent = numpadValH;
  document.getElementById('seg-m-val').textContent = numpadValM.padStart(2,'0');
}

function numpadKey(k) {
  if (numpadSeg === 'h') {
    if (k === 'C') { numpadValH = ''; numpadFreshH = false; }
    else if (k === 'del') {
      if (numpadFreshH) { numpadValH = ''; }
      else { numpadValH = numpadValH.length > 1 ? numpadValH.slice(0,-1) : ''; }
      numpadFreshH = false;
    }
    else {
      const base = numpadFreshH ? '' : numpadValH;
      numpadFreshH = false;
      const next = base === '' ? k : base + k;
      numpadValH = next.length > 2 ? next.slice(-2) : next;
    }
  } else {
    if (k === 'C') { numpadValM = ''; numpadFreshM = false; }
    else if (k === 'del') {
      if (numpadFreshM) { numpadValM = ''; }
      else { numpadValM = numpadValM.length > 1 ? numpadValM.slice(0,-1) : ''; }
      numpadFreshM = false;
    }
    else {
      const base2 = numpadFreshM ? '' : (numpadValM === '0' ? '' : numpadValM);
      numpadFreshM = false;
      const next = base2 === '' ? k : base2 + k;
      let val = parseInt(next);
      if (val > 59) val = 59;
      numpadValM = String(val);
    }
  }
  updateNumpadDisplay();
}

function closeNumpad() {
  document.getElementById('numpad-overlay').classList.add('hidden');
}

function numpadOk() {
  if (numpadValH === '' || numpadValH === undefined) numpadValH = '0';
  if (numpadValM === '' || numpadValM === undefined) numpadValM = '0';
  const h = parseInt(numpadValH) || 0;
  const m = parseInt(numpadValM) || 0;
  // 9:01以上は弾いて0にリセット
  if (h * 60 + m > 540) {
    numpadValH = '0';
    numpadValM = '00';
    updateNumpadDisplay();
    const disp = document.getElementById('seg-h-val');
    if (disp) { const orig = disp.textContent; disp.textContent = '!'; setTimeout(() => { disp.textContent = '0'; }, 600); }
    return;
  }
  if (numpadTargetH) numpadTargetH.value = h;
  if (numpadTargetM) numpadTargetM.value = m;
  closeNumpad();
  updateTimeDiffLabels();
  markSettingsDirty();
}

function updateTimeDiffLabels() {
  const wakeMin   = (parseInt(document.getElementById('set-wake-h')?.value)||0)*60  + (parseInt(document.getElementById('set-wake-m')?.value)||0);
  const leaveMin  = (parseInt(document.getElementById('set-leave-h')?.value)||0)*60 + (parseInt(document.getElementById('set-leave-m')?.value)||0);
  const arriveMin = (parseInt(document.getElementById('set-arrive-h')?.value)||0)*60+ (parseInt(document.getElementById('set-arrive-m')?.value)||0);

  // 起床→出社の差（wake - leave）
  const wakeToLeave = wakeMin - leaveMin;
  const subWake = document.getElementById('sub-wake');
  if (subWake) {
    if (wakeToLeave > 0) {
      const h = Math.floor(wakeToLeave / 60), m = wakeToLeave % 60;
      subWake.textContent = h > 0
        ? `出社まで ${h}時間${m > 0 ? m + '分' : ''}`
        : `出社まで ${m}分`;
    } else {
      subWake.textContent = '出社まで（要確認）';
    }
  }

  // 出社→到着の差（leave - arrive）
  const leaveToArrive = leaveMin - arriveMin;
  const subLeave = document.getElementById('sub-leave');
  if (subLeave) {
    if (leaveToArrive > 0) {
      const h = Math.floor(leaveToArrive / 60), m = leaveToArrive % 60;
      subLeave.textContent = h > 0
        ? `到着まで ${h}時間${m > 0 ? m + '分' : ''}`
        : `到着まで ${m}分`;
    } else {
      subLeave.textContent = '到着まで（要確認）';
    }
  }
}

// ダイヤ番号テンキー（スポット変更 & 設定入力 兼用）
let diaNumpadDateKey = null;
let diaNumpadVal = '1';
let diaNumpadOriginal = 1;
let diaNumpadMode = 'spot'; // 'spot' | 'dia' | 'cycle'
// true の間は、最初の数字キー入力で「表示中の値」を消してから新規入力を開始する
// （テンキーを開いた直後・確定後の状態）。C/削除操作をすれば通常の追記モードに戻る。
let diaNumpadFresh = true;

// スポット変更（予定画面から呼ぶ既存API）
function openDiaNumpad(dateKey, currentDia) {
  diaNumpadMode = 'spot';
  diaNumpadDateKey = dateKey;
  diaNumpadOriginal = getDiaForDate(new Date(dateKey.replace(/-/g,'/')));
  const _ov = DIA_OVERRIDES[dateKey];
  diaNumpadVal = String((_ov !== undefined ? (typeof _ov === 'object' ? _ov.dia : _ov) : currentDia));
  diaNumpadFresh = true;
  const d = new Date(dateKey.replace(/-/g,'/'));
  document.getElementById('dia-numpad-title').textContent = 'ダイヤ番号を変更';
  document.getElementById('dia-numpad-date').textContent =
    d.toLocaleDateString('ja-JP', { month:'long', day:'numeric', weekday:'short' });
  document.getElementById('dia-numpad-reset').style.display = '';
  document.getElementById('dia-numpad-hint').style.display = '';
  document.getElementById('dia-numpad-display').textContent = diaNumpadVal;
  document.getElementById('dia-numpad-overlay').classList.remove('hidden');
}

// 設定画面から呼ぶ（type: 'dia'）
function openDiaNumpadForSetting(type) {
  diaNumpadMode = type;
  diaNumpadDateKey = null;
  diaNumpadVal = String(parseInt(document.getElementById('set-dia').textContent) || SETTINGS.baseDia || 1);
  diaNumpadFresh = true;
  document.getElementById('dia-numpad-title').textContent = '基準日のダイヤ番号';
  document.getElementById('dia-numpad-date').textContent = '1〜' + getCycle() + ' の範囲で入力';
  document.getElementById('dia-numpad-reset').style.display = 'none';
  document.getElementById('dia-numpad-hint').style.display = 'none';
  document.getElementById('dia-numpad-display').textContent = diaNumpadVal;
  document.getElementById('dia-numpad-overlay').classList.remove('hidden');
}

function closeDiaNumpad() {
  document.getElementById('dia-numpad-overlay').classList.add('hidden');
  diaNumpadFresh = true;
}

function diaNumpadKey(k) {
  const maxVal = 99;
  if (k === 'C') {
    diaNumpadVal = '';
    diaNumpadFresh = false;
  } else if (k === 'del') {
    if (diaNumpadFresh) {
      // まだ何も打ってない状態でのdelは、プリセット値を丸ごと消すのと同義にする
      diaNumpadVal = '';
      diaNumpadFresh = false;
    } else {
      diaNumpadVal = diaNumpadVal.length > 1 ? diaNumpadVal.slice(0,-1) : '';
    }
  } else {
    // フレッシュ状態での最初の数字入力は、表示中の値を消してから打った数字だけにする
    const base = diaNumpadFresh ? '' : diaNumpadVal;
    diaNumpadFresh = false;
    const next = base === '' ? k : base + k;
    let val = parseInt(next);
    if (isNaN(val)) val = 0;
    if (val > maxVal) {
      // 桁あふれ：99に丸めず弾く（エラー表示して元の値に戻す）
      const disp = document.getElementById('dia-numpad-display');
      if (disp) {
        disp.textContent = '!';
        setTimeout(() => { disp.textContent = diaNumpadVal || ''; }, 400);
      }
      return;
    }
    if (val === 0 && diaNumpadMode !== 'spot') {
      diaNumpadVal = '';
    } else {
      diaNumpadVal = next.length > 0 ? String(val) : '';
    }
  }
  document.getElementById('dia-numpad-display').textContent = diaNumpadVal || '';
}

// ===== 都跡あり／なしの選択 =====
let _altChoiceKey = null, _altChoiceDia = null;
function openAltChoice(key, dia, name) {
  _altChoiceKey = key; _altChoiceDia = dia;
  const withName = name.endsWith('なし') ? name.replace(/なし$/, 'あり') : '通常';
  const none = ALT_OVERRIDES[key] === dia;
  document.getElementById('alt-choice-title').textContent = 'B' + dia + '（平日）';
  document.getElementById('alt-choice-sub').textContent = 'いまは「' + (none ? name : withName) + '」';
  document.getElementById('alt-choice-with').textContent = withName;
  document.getElementById('alt-choice-none').textContent = name;
  document.getElementById('alt-choice-overlay').classList.remove('hidden');
}
function closeAltChoice() {
  document.getElementById('alt-choice-overlay').classList.add('hidden');
}
function altChoose(none) {
  if (!_altChoiceKey) return closeAltChoice();
  const was = ALT_OVERRIDES[_altChoiceKey] === _altChoiceDia;
  if (none) ALT_OVERRIDES[_altChoiceKey] = _altChoiceDia; else delete ALT_OVERRIDES[_altChoiceKey];
  saveAltOverrides();
  // 上段と下段では時刻が違うので、変えたときは、その日の出勤・退勤の臨時変更は解除する
  if (was !== none) _clearShukkinTaikinOverridesForDate(_altChoiceKey);
  closeAltChoice();
  _calRefreshAfterEdit();
}
function diaNumpadReset() {
  delete DIA_OVERRIDES[diaNumpadDateKey];
  if (ALT_OVERRIDES[diaNumpadDateKey] !== undefined) { delete ALT_OVERRIDES[diaNumpadDateKey]; saveAltOverrides(); }
  delete SPECIAL_DAY_OVERRIDES[diaNumpadDateKey];
  // ダイヤを元に戻すので、同じ日の出勤・退勤の臨時変更も一緒に元に戻す
  _clearShukkinTaikinOverridesForDate(diaNumpadDateKey);
  saveDiaOverrides();
  saveSpecialDayOverrides();
  closeDiaNumpad();
  _calRefreshAfterEdit();
}

function diaNumpadOk() {
  const val = parseInt(diaNumpadVal);
  if (diaNumpadMode === 'master') {
    // masterモード：1〜getCycle()の範囲チェック
    if (isNaN(val) || val < 1 || val > getCycle()) {
      document.getElementById('dia-numpad-display').textContent = '!';
      setTimeout(() => { document.getElementById('dia-numpad-display').textContent = diaNumpadVal || ''; }, 600);
      return;
    }
    _mDia = val;
    const btn = document.getElementById('master-dia-btn');
    if (btn) btn.textContent = val + '番';
    closeDiaNumpad();
    _refreshTeireSwitch();
    _refreshMasterFields();
  } else {
    // spot / dia モード：ICHIRAN_DATA存在チェック + 99(臨時) + 0(年休/指定公休・spotのみ)
    const validDias = new Set(ICHIRAN_DATA.map(r => r.dia));
    validDias.add(99);
    if (diaNumpadMode === 'spot') validDias.add(0);
    if (isNaN(val) || !validDias.has(val)) {
      document.getElementById('dia-numpad-display').textContent = '!';
      setTimeout(() => { document.getElementById('dia-numpad-display').textContent = diaNumpadVal || ''; }, 600);
      return;
    }
    if (diaNumpadMode === 'spot') {
      if (val === 0) {
        closeDiaNumpad();
        _specialDayDateKey = diaNumpadDateKey;
        document.getElementById('special-day-type-overlay').classList.remove('hidden');
        return;
      }
      if (val === 99) {
        closeDiaNumpad();
        _rinjiDateKey = diaNumpadDateKey;
        openRinjiSeriesOverlay();
        return;
      }
      if (SPECIAL_DAY_OVERRIDES[diaNumpadDateKey] !== undefined) {
        delete SPECIAL_DAY_OVERRIDES[diaNumpadDateKey];
        saveSpecialDayOverrides();
      }
      // 変更前の実効ダイヤ番号（override中ならその値、無ければ本来のローテーション番号）
      const _prevOv = DIA_OVERRIDES[diaNumpadDateKey];
      const prevEffectiveDia = _prevOv !== undefined ? (typeof _prevOv === 'object' ? _prevOv.dia : _prevOv) : diaNumpadOriginal;
      if (val === diaNumpadOriginal) {
        delete DIA_OVERRIDES[diaNumpadDateKey];
      } else {
        DIA_OVERRIDES[diaNumpadDateKey] = val;
      }
      // ダイヤ番号が実際に変わった場合、その日の出勤・退勤の臨時変更（時刻上書き）は
      // 古いダイヤに紐づくものなので一緒に解除する（ダイヤ番号変更が最優先）
      if (val !== prevEffectiveDia) {
        _clearShukkinTaikinOverridesForDate(diaNumpadDateKey);
      }
      saveDiaOverrides();
      const _altKey0 = diaNumpadDateKey;
      closeDiaNumpad();
      // 平日で上段・下段がある番号（今は38）なら、「都跡あり／なし」の選択フォームを出す。無い番号なら選択は消す
      const _altName = _altNameFor(val, _altKey0);
      if (!_altName && ALT_OVERRIDES[_altKey0] !== undefined) { delete ALT_OVERRIDES[_altKey0]; saveAltOverrides(); }
      _calRefreshAfterEdit();
      if (_altName) openAltChoice(_altKey0, val, _altName);
    } else {
      // dia モード（設定画面の基準ダイヤ番号）
      document.getElementById('set-dia').textContent = val;
      closeDiaNumpad();
      markSettingsDirty();
    }
  }
}

updateClock();
renderCalendarTab();
switchTab('calendar');

// ── 画面の「本当に見えている高さ」を常に--app-heightに反映する ──
// スマホのブラウザはアドレスバーの出没で見える高さが変わり、CSSのdvhだけでは
// 反映が追いつかない・ズレることがあるため、JSでvisualViewportを実測して直接同期する。
(function() {
  function syncAppHeight() {
    const vv = window.visualViewport;
    const zoomed = !!(vv && vv.scale > 1.01);
    document.documentElement.classList.toggle('is-zoomed', zoomed);
    // ピンチ拡大中は高さを更新しない（毎フレーム再レイアウトしてカクつくため）。
    // 元のサイズに戻った時のイベントで、通常どおり実測値に同期される。
    if (zoomed) return;
    const h = vv ? vv.height : window.innerHeight;
    document.documentElement.style.setProperty('--app-height', h + 'px');
  }
  syncAppHeight();
  window.addEventListener('resize', syncAppHeight);
  window.addEventListener('orientationchange', syncAppHeight);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncAppHeight);
    window.visualViewport.addEventListener('scroll', syncAppHeight);
  }
})();

// ── 予定タブ：左右フリックで月を切替（指の動きに追従してリアルタイムにスライド） ──
(function() {
  const el = document.getElementById('view-calendar');
  if (!el) return;

  let startX = 0, startY = 0;
  let lastX = 0, lastTime = 0;
  let axis = null;      // 'h'（横スワイプ確定）/ 'v'（縦スクロール）/ null（未確定）
  let sliding = false;  // スナップ演出（確定アニメーション）中はジェスチャーを無視
  let vw0 = 0;          // touchstart時点でキャッシュしたビューポート幅(px)。ドラッグ中は読み直さない
  let pitch0 = 0;       // 1パネル分の移動量(px) = vw0 + CAL_SLIDE_GAP
  let basePx = 0;       // 現在の基準位置(px)。常に -pitch0
  let pendingDx = null; // rAFで書き出す前のtransform用オフセット
  let rafId = null;

  function isCardOpen() {
    const overlay = document.getElementById('cal-day-card-overlay');
    return overlay && !overlay.classList.contains('hidden');
  }
  // ピンチ拡大中は1本指ドラッグが「画面の移動」になるので、月スワイプは止める
  function isZoomed() {
    return !!(window.visualViewport && window.visualViewport.scale > 1.01);
  }
  function getTrack() { return document.getElementById('cal-slider-track'); }
  function getViewport() { return document.getElementById('cal-slider-viewport'); }

  function flushTransform() {
    rafId = null;
    if (pendingDx === null) return;
    const track = getTrack();
    if (track) track.style.transform = `translateX(${basePx + pendingDx}px)`;
    pendingDx = null;
  }

  el.addEventListener('touchstart', function(e) {
    if (sliding || isCardOpen() || isZoomed()) { axis = null; return; }
    const t = e.touches[0];
    startX = lastX = t.clientX;
    startY = t.clientY;
    lastTime = Date.now();
    axis = null;

    // ビューポート幅はここで一度だけ測って以後使い回す（touchmove中のレイアウト再計算を避ける）
    const vp = getViewport();
    vw0 = vp ? vp.clientWidth : el.clientWidth;
    pitch0 = vw0 + CAL_SLIDE_GAP;
    basePx = -pitch0;
  }, { passive: true });

  el.addEventListener('touchmove', function(e) {
    if (sliding || isCardOpen() || isZoomed()) return;
    if (e.touches.length > 1) { if (axis !== 'h') axis = 'p'; return; } // 2本指(ピンチ)は月スワイプにしない

    const t = e.touches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;

    if (axis === null) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) axis = 'h';
      else if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) axis = 'v';
    }
    if (axis !== 'h') return; // 縦スクロールの可能性がある間はブラウザ標準動作に任せる

    let clamped = dx;
    if (clamped > pitch0) clamped = pitch0;
    if (clamped < -pitch0) clamped = -pitch0;

    // 実際のstyle書き換えは次の描画フレームにまとめる（1タッチイベント毎に書かない）
    pendingDx = clamped;
    if (rafId === null) rafId = requestAnimationFrame(flushTransform);

    lastX = t.clientX;
    lastTime = Date.now();
  }, { passive: true }); // touch-action:pan-y で横のブラウザ動作は無効化済みなのでpreventDefault不要

  el.addEventListener('touchend', function(e) {
    if (sliding || isCardOpen() || isZoomed()) { axis = null; return; }
    if (axis !== 'h') { axis = null; return; } // ドラッグしてなければ通常のタップとして処理させる

    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    pendingDx = null;

    const track = getTrack();
    const viewport = getViewport();
    if (!track) { axis = null; return; }

    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    // 直近のtouchmoveからの瞬間速度（px/ms）。小さい移動量でも勢いがあれば確定させる。
    const dtLast = Math.max(1, Date.now() - lastTime);
    const velocity = (t.clientX - lastX) / dtLast;

    const DIST_THRESHOLD = Math.min(90, vw0 * 0.28);
    const VELOCITY_THRESHOLD = 0.55;

    let target = 'cur';
    if (dx <= -DIST_THRESHOLD || velocity <= -VELOCITY_THRESHOLD) target = 'next';
    else if (dx >= DIST_THRESHOLD || velocity >= VELOCITY_THRESHOLD) target = 'prev';

    e.preventDefault(); // ドラッグ確定後に余計なclickが発火するのを防ぐ

    sliding = true;
    track.style.transition = 'transform 0.26s cubic-bezier(0.22, 0.61, 0.36, 1)';
    if (viewport) viewport.style.transition = 'height 0.26s cubic-bezier(0.22, 0.61, 0.36, 1)';

    const finish = () => {
      track.removeEventListener('transitionend', finish);
      if (target === 'next') {
        _calTabDate.setMonth(_calTabDate.getMonth() + 1);
        renderCalendarTab();
      } else if (target === 'prev') {
        _calTabDate.setMonth(_calTabDate.getMonth() - 1);
        renderCalendarTab();
      } else {
        track.style.transition = 'none';
        track.style.transform = `translateX(${basePx}px)`;
        if (viewport) viewport.style.transition = 'none';
      }
      sliding = false;
      axis = null;
    };
    track.addEventListener('transitionend', finish);

    if (target === 'next') {
      const nextPanel = document.getElementById('cal-panel-next');
      if (viewport && nextPanel) viewport.style.height = nextPanel.offsetHeight + 'px';
      track.style.transform = `translateX(${basePx - pitch0}px)`;
    } else if (target === 'prev') {
      const prevPanel = document.getElementById('cal-panel-prev');
      if (viewport && prevPanel) viewport.style.height = prevPanel.offsetHeight + 'px';
      track.style.transform = `translateX(${basePx + pitch0}px)`;
    } else {
      track.style.transform = `translateX(${basePx}px)`;
    }
  }, { passive: false });
})();


// スクリプト末尾で直接呼び出し（DOMContentLoaded は既に発火済みのため）
checkDefaultWarning();

// 保存・読込ボタン：touchend のみ登録して Android の touch+click 二重発火を防ぐ
(function() {
  function addTapOnly(id, fn) {
    const el = document.getElementById(id);
    if (!el) return;
    let touched = false;
    el.addEventListener('touchend', function(e) {
      e.preventDefault();
      touched = true;
      fn();
      setTimeout(() => { touched = false; }, 500);
    }, { passive: false });
    el.addEventListener('click', function(e) {
      if (touched) { touched = false; return; }
      fn();
    });
  }
  addTapOnly('btn-save', openSaveModal);
  addTapOnly('btn-load', loadAppFromFile);
})();


// ===== 出勤時間（勤務開始）臨時変更テンキー =====
let _skDateKey = null, _skIdx = 0, _skOrigTime = '', _skSeg = 'h';
let _skH = '0', _skM = '00';
// true の間は、最初の数字キー入力で「表示中の値」を消してから新規入力を開始する
let _skFreshH = true, _skFreshM = true;

function openShukkinNumpad(dateKey, idx, origTime) {
  _skDateKey = dateKey;
  _skIdx = idx;
  _skOrigTime = origTime;
  var okey = dateKey + '_' + idx;
  var existing = SHUKKIN_OVERRIDES[okey];
  var initMin = (existing !== undefined) ? existing : (timeToMin(origTime) || 0);
  var baseMin = ((initMin % 1440) + 1440) % 1440;
  _skH = String(Math.floor(baseMin / 60));
  _skM = String(baseMin % 60).padStart(2, '0');
  _skSeg = 'h';
  _skFreshH = true;
  _skFreshM = true;
  var d = new Date(dateKey.replace(/-/g, '/'));
  document.getElementById('sk-np-date').textContent =
    d.toLocaleDateString('ja-JP', {month:'long', day:'numeric', weekday:'short'});
  _skUpdateDisplay();
  _skSelectSeg('h');
  document.getElementById('sk-np-overlay').classList.remove('hidden');
}
function _skSelectSeg(seg) {
  _skSeg = seg;
  document.getElementById('sk-np-seg-h').classList.toggle('active', seg === 'h');
  document.getElementById('sk-np-seg-m').classList.toggle('active', seg === 'm');
}
function _skUpdateDisplay() {
  document.getElementById('sk-np-h-val').textContent = _skH || '0';
  document.getElementById('sk-np-m-val').textContent = (_skM || '0').padStart(2, '0');
}
function skKey(k) {
  if (_skSeg === 'h') {
    if (k === 'C') { _skH = ''; _skFreshH = false; }
    else if (k === 'del') {
      if (_skFreshH) { _skH = ''; }
      else { _skH = _skH.length > 1 ? _skH.slice(0,-1) : ''; }
      _skFreshH = false;
    }
    else {
      var base = _skFreshH ? '' : _skH;
      _skFreshH = false;
      var n = (base === '' ? k : base + k);
      _skH = n.length > 2 ? n.slice(-2) : n;
    }
  } else {
    if (k === 'C') { _skM = ''; _skFreshM = false; }
    else if (k === 'del') {
      if (_skFreshM) { _skM = ''; }
      else { _skM = _skM.length > 1 ? _skM.slice(0,-1) : ''; }
      _skFreshM = false;
    }
    else {
      var base2 = _skFreshM ? '' : (_skM === '0' ? '' : _skM);
      _skFreshM = false;
      var n2 = (base2 === '' ? k : base2 + k);
      var v = parseInt(n2); if (v > 59) v = 59;
      _skM = String(v);
    }
  }
  _skUpdateDisplay();
}
function skReset() {
  delete SHUKKIN_OVERRIDES[_skDateKey + '_' + _skIdx];
  saveShukkinOverrides();
  document.getElementById('sk-np-overlay').classList.add('hidden');
  _calRefreshAfterEdit();
}
function skCancel() {
  document.getElementById('sk-np-overlay').classList.add('hidden');
}
function skOk() {
  var h = parseInt(_skH) || 0;
  var m = parseInt(_skM) || 0;
  if (h > 23 || m > 59) {
    var disp = document.getElementById('sk-np-h-val');
    if (disp) { var orig = disp.textContent; disp.textContent = '!'; setTimeout(function(){ disp.textContent = orig; }, 600); }
    return;
  }
  var newMin = h * 60 + m;
  var origMin = timeToMin(_skOrigTime);
  var okey = _skDateKey + '_' + _skIdx;

  // テンキーは0〜23時のみ入力可のため、元の出勤時刻がもともと翌日扱い（+表記）だった場合は
  // 変更後も翌日の時刻として扱う（例: 元が+0:41 → 翌日のまま維持）
  var isOrigNextDay = origMin !== null && origMin >= 1440;
  var adjustedMin = newMin + (isOrigNextDay ? 1440 : 0);

  if (origMin !== null && adjustedMin === origMin) { delete SHUKKIN_OVERRIDES[okey]; }
  else { SHUKKIN_OVERRIDES[okey] = adjustedMin; }
  saveShukkinOverrides();
  document.getElementById('sk-np-overlay').classList.add('hidden');
  _calRefreshAfterEdit();
}

// ===== 臨時ダイヤ種別選択 =====
let _rinjiDateKey = '';
function _rinjiCommit(type) {
  // type: '全日' or '中間'
  DIA_OVERRIDES[_rinjiDateKey] = { dia: 99, type: type };
  saveDiaOverrides();
  if (SPECIAL_DAY_OVERRIDES[_rinjiDateKey] !== undefined) {
    delete SPECIAL_DAY_OVERRIDES[_rinjiDateKey];
    saveSpecialDayOverrides();
  }
  // ダイヤ番号（99・臨時）に変わるので、古いダイヤに紐づく出勤・退勤の臨時変更は解除する
  _clearShukkinTaikinOverridesForDate(_rinjiDateKey);
}
// 「臨時」を選んだ場合：全日/中間だけ選んで終わり（時間は手入力）
function selectRinjiType(type) {
  _rinjiCommit(type);
  document.getElementById('rinji-type-overlay').classList.add('hidden');
  _calRefreshAfterEdit();
}

// ===== 臨時ダイヤ：ダイヤ種別（A/C/D/高速/WS）選択 =====
let _rinjiSeries = null;
function openRinjiSeriesOverlay() {
  _rinjiSeries = null;
  document.getElementById('rinji-series-overlay').classList.remove('hidden');
}
function selectRinjiSeries(series) {
  // A/C/D/高速/WS：全日か中間かは番号のデータで決まる（Dに中間はない）
  _rinjiCommit('全日');
  _rinjiSeries = series;
  document.getElementById('rinji-series-overlay').classList.add('hidden');
  openRinjiNumNumpad();
}
function selectRinjiRinji() {
  document.getElementById('rinji-series-overlay').classList.add('hidden');
  document.getElementById('rinji-type-overlay').classList.remove('hidden');
}
function cancelRinjiSeries() {
  document.getElementById('rinji-series-overlay').classList.add('hidden');
}

// ===== 臨時ダイヤ：番号入力テンキー（1〜89） =====
let rinjiNumVal = '';
let rinjiNumFresh = true;
function openRinjiNumNumpad() {
  rinjiNumVal = '';
  rinjiNumFresh = true;
  document.getElementById('rinji-num-title').textContent = _rinjiSeries + ' の番号を入力';
  document.getElementById('rinji-num-display').textContent = '';
  document.getElementById('rinji-num-numpad-overlay').classList.remove('hidden');
}
function closeRinjiNumNumpad() {
  document.getElementById('rinji-num-numpad-overlay').classList.add('hidden');
}
function rinjiNumKey(k) {
  const maxVal = 89;
  if (k === 'C') {
    rinjiNumVal = '';
    rinjiNumFresh = false;
  } else if (k === 'del') {
    if (rinjiNumFresh) {
      rinjiNumVal = '';
      rinjiNumFresh = false;
    } else {
      rinjiNumVal = rinjiNumVal.length > 1 ? rinjiNumVal.slice(0, -1) : '';
    }
  } else {
    const base = rinjiNumFresh ? '' : rinjiNumVal;
    rinjiNumFresh = false;
    const next = base === '' ? k : base + k;
    let val = parseInt(next);
    if (isNaN(val)) val = 0;
    if (val > maxVal) {
      const disp = document.getElementById('rinji-num-display');
      if (disp) {
        disp.textContent = '!';
        setTimeout(() => { disp.textContent = rinjiNumVal || ''; }, 400);
      }
      return;
    }
    rinjiNumVal = next.length > 0 ? String(val) : '';
  }
  document.getElementById('rinji-num-display').textContent = rinjiNumVal || '';
}
function rinjiNumOk() {
  const val = parseInt(rinjiNumVal);
  if (isNaN(val) || val < 1 || val > 89) {
    const disp = document.getElementById('rinji-num-display');
    if (disp) {
      disp.textContent = '!';
      setTimeout(() => { disp.textContent = rinjiNumVal || ''; }, 600);
    }
    return;
  }
  if (DIA_OVERRIDES[_rinjiDateKey] && typeof DIA_OVERRIDES[_rinjiDateKey] === 'object') {
    DIA_OVERRIDES[_rinjiDateKey].label = { series: _rinjiSeries, num: val };
    saveDiaOverrides();
  }
  closeRinjiNumNumpad();
  _calRefreshAfterEdit();
}
function skipRinjiNum() {
  closeRinjiNumNumpad();
  _calRefreshAfterEdit();
}
function cancelRinjiType() {
  document.getElementById('rinji-type-overlay').classList.add('hidden');
}

let _specialDayDateKey = '';
function selectSpecialDayType(type) {
  // type: '年休' or '指定公休'
  // ダイヤ番号のスポット上書きが残っていた場合は解除し、本来の（57日ローテーションの）番号に戻す
  if (DIA_OVERRIDES[_specialDayDateKey] !== undefined) {
    delete DIA_OVERRIDES[_specialDayDateKey];
    saveDiaOverrides();
  }
  SPECIAL_DAY_OVERRIDES[_specialDayDateKey] = type;
  saveSpecialDayOverrides();
  // 年休・指定公休になるので、古いダイヤに紐づく出勤・退勤の臨時変更は解除する
  _clearShukkinTaikinOverridesForDate(_specialDayDateKey);
  document.getElementById('special-day-type-overlay').classList.add('hidden');
  _calRefreshAfterEdit();
}
function cancelSpecialDayType() {
  document.getElementById('special-day-type-overlay').classList.add('hidden');
}

// ===== 退勤時間臨時変更テンキー =====
let _tkDateKey = '', _tkIdx = 0, _tkOrigTime = '', _tkH = '0', _tkM = '00', _tkSeg = 'h';
// true の間は、最初の数字キー入力で「表示中の値」を消してから新規入力を開始する
let _tkFreshH = true, _tkFreshM = true;
function openTaikinNumpad(dateKey, idx, origTime) {
  _tkDateKey = dateKey;
  _tkIdx = idx;
  _tkOrigTime = origTime;
  var okey = dateKey + '_' + idx;
  var existing = TAIKIN_OVERRIDES[okey];
  var initMin = (existing !== undefined) ? existing : (timeToMin(origTime) || 0);
  var baseMin = ((initMin % 1440) + 1440) % 1440;
  _tkH = String(Math.floor(baseMin / 60));
  _tkM = String(baseMin % 60).padStart(2, '0');
  _tkSeg = 'h';
  _tkFreshH = true;
  _tkFreshM = true;
  var d = new Date(dateKey.replace(/-/g, '/'));
  document.getElementById('tk-np-date').textContent =
    d.toLocaleDateString('ja-JP', {month:'long', day:'numeric', weekday:'short'});
  _tkUpdateDisplay();
  _tkSelectSeg('h');
  document.getElementById('tk-np-overlay').classList.remove('hidden');
}
function _tkSelectSeg(seg) {
  _tkSeg = seg;
  document.getElementById('tk-np-seg-h').classList.toggle('active', seg === 'h');
  document.getElementById('tk-np-seg-m').classList.toggle('active', seg === 'm');
}
function _tkUpdateDisplay() {
  document.getElementById('tk-np-h-val').textContent = _tkH || '0';
  document.getElementById('tk-np-m-val').textContent = (_tkM || '0').padStart(2, '0');
}
function tkKey(k) {
  if (_tkSeg === 'h') {
    if (k === 'C') { _tkH = ''; _tkFreshH = false; }
    else if (k === 'del') {
      if (_tkFreshH) { _tkH = ''; }
      else { _tkH = _tkH.length > 1 ? _tkH.slice(0,-1) : ''; }
      _tkFreshH = false;
    }
    else {
      var base = _tkFreshH ? '' : _tkH;
      _tkFreshH = false;
      var n = (base === '' ? k : base + k);
      _tkH = n.length > 2 ? n.slice(-2) : n;
    }
  } else {
    if (k === 'C') { _tkM = ''; _tkFreshM = false; }
    else if (k === 'del') {
      if (_tkFreshM) { _tkM = ''; }
      else { _tkM = _tkM.length > 1 ? _tkM.slice(0,-1) : ''; }
      _tkFreshM = false;
    }
    else {
      var base2 = _tkFreshM ? '' : (_tkM === '0' ? '' : _tkM);
      _tkFreshM = false;
      var n2 = (base2 === '' ? k : base2 + k);
      var v = parseInt(n2); if (v > 59) v = 59;
      _tkM = String(v);
    }
  }
  _tkUpdateDisplay();
}
function tkReset() {
  delete TAIKIN_OVERRIDES[_tkDateKey + '_' + _tkIdx];
  saveTaikinOverrides();
  document.getElementById('tk-np-overlay').classList.add('hidden');
  _calRefreshAfterEdit();
}
function tkCancel() {
  document.getElementById('tk-np-overlay').classList.add('hidden');
}
function tkOk() {
  var h = parseInt(_tkH) || 0;
  var m = parseInt(_tkM) || 0;
  if (h > 23 || m > 59) {
    var disp = document.getElementById('tk-np-h-val');
    if (disp) { var orig = disp.textContent; disp.textContent = '!'; setTimeout(function(){ disp.textContent = orig; }, 600); }
    return;
  }
  var newMin = h * 60 + m;
  var origMin = timeToMin(_tkOrigTime);
  var okey = _tkDateKey + '_' + _tkIdx;

  // テンキーは0〜23時のみ入力可のため、出勤時刻（時計時刻）より前の退勤時刻は
  // 日をまたいだ翌日の時刻とみなして +1440分する（例: 出勤17:30・退勤0:50 → 翌0:50）
  var dParts = _tkDateKey.split('-').map(Number);
  var sched = getSchedule(new Date(dParts[0], dParts[1] - 1, dParts[2]));
  var sh = sched.shifts && sched.shifts[_tkIdx];
  var startMin = null;
  if (sh) {
    var skOv = SHUKKIN_OVERRIDES[_tkDateKey + '_' + _tkIdx];
    startMin = skOv !== undefined ? skOv : timeToMin(sh.shukkinTime);
  }
  var startMinNorm = startMin !== null ? ((startMin % 1440) + 1440) % 1440 : null;
  var adjustedMin = (startMinNorm !== null && newMin < startMinNorm) ? newMin + 1440 : newMin;

  if (origMin !== null && adjustedMin === origMin) { delete TAIKIN_OVERRIDES[okey]; }
  else { TAIKIN_OVERRIDES[okey] = adjustedMin; }
  saveTaikinOverrides();
  document.getElementById('tk-np-overlay').classList.add('hidden');
  _calRefreshAfterEdit();
}
setInterval(updateClock, 30000);

// ⑤ 日付変わり目（深夜0時）に再描画
(function scheduleMidnightRender() {
  var now = new Date();
  var msToMidnight = (new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)) - now + 500;
  setTimeout(function() {
    if (currentView === 'calendar') renderCalendarTab();
    if (currentView === 'ichiran') renderIchiran();
    scheduleMidnightRender();
  }, msToMidnight);
})();
