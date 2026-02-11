# Copyright (c) 2024 Huawei Technologies Co., Ltd.
# openUBMC is licensed under Mulan PSL v2.
# You can use this software according to the terms and conditions of the Mulan PSL v2.
# You may obtain a copy of Mulan PSL v2 at:
#         http://license.coscl.org.cn/MulanPSL2
# THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
# EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
# MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
# See the Mulan PSL v2 for more details.
from conanbase import ConanBase, copy, os


required_conan_version = ">=1.60.0"


def build_ldap_enabled_configure():
    configure = ""
    with open('src/model/configure.ts', 'r') as fi:
        configure = fi.read()
    configure = configure.replace("export const LDAP_PAGE_ENABLED = true;", "export const LDAP_PAGE_ENABLED = false;")
    with open('src/model/configure.ts', 'w') as fo:
        fo.write(configure)


def build_energy_enabled_configure():
    configure = ""
    with open('src/model/configure.ts', 'r') as fi:
        configure = fi.read()
    configure = configure.replace("export const ENERGY_PAGE_ENABLED = true;", 
                                    "export const ENERGY_PAGE_ENABLED = false;")
    with open('src/model/configure.ts', 'w') as fo:
        fo.write(configure)


def build_vtpcm_enabled_configure():
    configure = ""
    with open('src/model/configure.ts', 'r') as fi:
        configure = fi.read()
    configure = configure.replace("export const VTPCM_PAGE_ENABLED = false;", 
                                    "export const VTPCM_PAGE_ENABLED = true;")
    with open('src/model/configure.ts', 'w') as fo:
        fo.write(configure)


def build_webvnc_enabled_configure():
    configure = ""
    with open('src/model/configure.ts', 'r') as fi:
        configure = fi.read()
    configure = configure.replace("export const WEBVNC_PAGE_ENABLED = false;",
                                    "export const WEBVNC_PAGE_ENABLED = true;")
    with open('src/model/configure.ts', 'w') as fo:
        fo.write(configure)

    router = ""
    with open('src/apps/app-bmc/router/app-router.ts', 'r') as ri:
        router = ri.read()
    router = router.replace("},",
                                    "},{ path: '/vnc_h5', name: 'VNC', component: () => import('@/pages/VirtualControl/VncH5/VncH5.vue'),},")
    with open('src/apps/app-bmc/router/app-router.ts', 'w') as ro:
        ro.write(router)

    package = ""
    with open('package.json', 'r') as pi:
        package = pi.read()
    package = package.replace("\"axios\": \"1.12.0\",",
                                    "\"axios\": \"1.12.0\",\"@novnc/novnc\": \"1.3.0\",")
    with open('package.json', 'w') as po:
        po.write(package)


def build_three_dui_enabled_configure():
    package = ""
    with open('package.json', 'r') as pi:
        package = pi.read()
    package = package.replace("\"vue-router\": \"4.4.3\",",
                                    "\"vue-router\": \"4.4.3\",\"three\": \"0.178.0\",")
    with open('package.json', 'w') as po:
        po.write(package)

    home_src = ""
    home_path = 'src/apps/app-bmc/Navigate/Home/Home.vue'
    with open(home_path, 'r') as fi:
        home_src = fi.read()

    home_src = home_src.replace(
        "@/pages/Home/Home.vue",
        "@/pages/Home/HomeReconstructed.vue",
    )
    with open(home_path, 'w') as fo:
        fo.write(home_src)


class WebUIConan(ConanBase):
    name = "webui"
    license = "BSD licence"
    generators = "VirtualBuildEnv"
    homepage = "https://www.huawei.com/"
    description = ""
    chost = None
    settings = "arch"

    def build(self):
        ldap_enabled = self.options.ldap_enabled
        energy_enabled = self.options.energy_enabled
        vtpcm_enabled = self.options.vtpcm_enabled
        webvnc_enabled = self.options.webvnc_enabled
        three_dui_enabled = self.options.three_dui_enabled
        if ldap_enabled == False:
            build_ldap_enabled_configure()
        if energy_enabled == False:
            build_energy_enabled_configure()
        if vtpcm_enabled:
            build_vtpcm_enabled_configure()
        if webvnc_enabled:
            build_webvnc_enabled_configure()
        if three_dui_enabled:
            build_three_dui_enabled_configure()
        self.run(f"npm install")
        self.run(f"npm run build")

    def package(self):
        self.run(f"rm -rf node_modules")
        self.run(f"npm install --production")
        if os.path.isfile("public/permissions.ini"):
            copy(self, "permissions.ini", src=os.path.join(self.source_folder, "public"), 
                dst=self.package_folder, keep_path=True)
        # 排除文件 
        three_dui_enabled = self.options.three_dui_enabled
        excludes = None if three_dui_enabled else (
            "**/server_model.*",
            "**/server_model/**",
        )
        # 切换dist为工作目录
        copy(self, "*", src=os.path.join(self.source_folder, "dist"), 
            dst=os.path.join(self.package_folder, "opt/bmc/web/htdocs/"),
            excludes=excludes,)
    
    def layout(self):
        pass
