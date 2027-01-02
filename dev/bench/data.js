window.BENCHMARK_DATA = {
  "lastUpdate": 1798880055047,
  "repoUrl": "https://github.com/stormsia/maily",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "name": "stormsia",
            "username": "stormsia",
            "email": "sf_root@outlook.com"
          },
          "committer": {
            "name": "stormsia",
            "username": "stormsia",
            "email": "sf_root@outlook.com"
          },
          "id": "08d964c7738b092473eb403f6ee73978e619be0f",
          "message": "fix(tests): enhance resource management and suppress warnings in test cases",
          "timestamp": "2026-10-31T21:06:26Z",
          "url": "https://github.com/stormsia/mailtmapi/commit/08d964c7738b092473eb403f6ee73978e619be0f"
        },
        "date": 1793481411827,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61360.87065944241,
            "unit": "iter/sec",
            "range": "stddev: 0.00000355434065469528",
            "extra": "mean: 16.297030815453674 usec\nrounds: 649"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58453.98538760537,
            "unit": "iter/sec",
            "range": "stddev: 0.000004083033709967025",
            "extra": "mean: 17.107473397563083 usec\nrounds: 15976"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73736.70462999864,
            "unit": "iter/sec",
            "range": "stddev: 0.000002518948477362371",
            "extra": "mean: 13.56176689774614 usec\nrounds: 27696"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49298.97515932694,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030973248600759254",
            "extra": "mean: 20.28439732810163 usec\nrounds: 31961"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 270.549340182835,
            "unit": "iter/sec",
            "range": "stddev: 0.0004535338108059398",
            "extra": "mean: 3.69618347368435 msec\nrounds: 57"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 184.54564664050585,
            "unit": "iter/sec",
            "range": "stddev: 0.00009559032937254939",
            "extra": "mean: 5.418713571434149 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 185.15708923020557,
            "unit": "iter/sec",
            "range": "stddev: 0.0006570530541665629",
            "extra": "mean: 5.400819402365422 msec\nrounds: 169"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b3c80f8b548a6453f3c83c49aa82a13e70910c6",
          "message": "Merge pull request #22 from stormsia/dependabot/pip/dev-dependencies-6fc60bd542\n\ndeps: update mypy requirement from >=2.4.0 to >=2.4.1 in the dev-dependencies group",
          "timestamp": "2026-11-01T03:07:17+03:00",
          "tree_id": "8d1245f30ac0b427aff21a928e7d8940b1d307eb",
          "url": "https://github.com/stormsia/mailtmapi/commit/2b3c80f8b548a6453f3c83c49aa82a13e70910c6"
        },
        "date": 1793491674393,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62277.748021812855,
            "unit": "iter/sec",
            "range": "stddev: 0.000003422991411431",
            "extra": "mean: 16.05709955423804 usec\nrounds: 673"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 56108.191263887,
            "unit": "iter/sec",
            "range": "stddev: 0.000004755081188456081",
            "extra": "mean: 17.822709616441184 usec\nrounds: 14288"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 72261.60729797094,
            "unit": "iter/sec",
            "range": "stddev: 0.00000304439393143624",
            "extra": "mean: 13.838607213322797 usec\nrounds: 19769"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48271.80027688127,
            "unit": "iter/sec",
            "range": "stddev: 0.000005848046561688943",
            "extra": "mean: 20.71602870131463 usec\nrounds: 32333"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 262.1245487695711,
            "unit": "iter/sec",
            "range": "stddev: 0.0005193108667221925",
            "extra": "mean: 3.814980339285512 msec\nrounds: 56"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 177.321573839411,
            "unit": "iter/sec",
            "range": "stddev: 0.00024344959840622992",
            "extra": "mean: 5.639471714285804 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 191.74769185212708,
            "unit": "iter/sec",
            "range": "stddev: 0.00037603709273814596",
            "extra": "mean: 5.215186635838021 msec\nrounds: 173"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e329872b771b25f8c3cdfd1b0a23ec645f4d322",
          "message": "Merge pull request #23 from stormsia/dependabot/pip/fastapi-stack-f24027b879\n\ndeps: bump the fastapi-stack group with 2 updates",
          "timestamp": "2026-11-01T03:09:12+03:00",
          "tree_id": "e16bce3a154de2ef0cba7f690a9ab6e5f94a967f",
          "url": "https://github.com/stormsia/mailtmapi/commit/5e329872b771b25f8c3cdfd1b0a23ec645f4d322"
        },
        "date": 1793491789858,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 69634.1489750425,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024775634740276875",
            "extra": "mean: 14.360770034805897 usec\nrounds: 574"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 65992.29742340013,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018673495607049276",
            "extra": "mean: 15.153283626179853 usec\nrounds: 14230"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 69074.64031533671,
            "unit": "iter/sec",
            "range": "stddev: 0.000002133091402300602",
            "extra": "mean: 14.477093118905014 usec\nrounds: 27481"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 45662.168712768194,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028565328879859096",
            "extra": "mean: 21.89996726371818 usec\nrounds: 30150"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 297.8825919211316,
            "unit": "iter/sec",
            "range": "stddev: 0.0004070505101143504",
            "extra": "mean: 3.357027322579372 msec\nrounds: 62"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 209.85917072426014,
            "unit": "iter/sec",
            "range": "stddev: 0.00012039218699404767",
            "extra": "mean: 4.765100312503989 msec\nrounds: 16"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 193.33772693319958,
            "unit": "iter/sec",
            "range": "stddev: 0.000769894069612913",
            "extra": "mean: 5.17229624999942 msec\nrounds: 180"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "e2601d046a02cf8db36b06e66f7cc8fa79786be5",
          "message": "ci(workflows): add cache-suffix to prevent UV cache collisions and enable direct merge fallback for Dependabot",
          "timestamp": "2026-11-01T03:12:45+03:00",
          "tree_id": "449e788b7aa60ff7c796e9cce03bcc68ee398172",
          "url": "https://github.com/stormsia/mailtmapi/commit/e2601d046a02cf8db36b06e66f7cc8fa79786be5"
        },
        "date": 1793492006007,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89485.43841743613,
            "unit": "iter/sec",
            "range": "stddev: 0.00000148592159868097",
            "extra": "mean: 11.175002522032134 usec\nrounds: 793"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85623.78703888335,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018813467560301665",
            "extra": "mean: 11.67899756110859 usec\nrounds: 20091"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 102833.60766719443,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034733473173219965",
            "extra": "mean: 9.72444731528189 usec\nrounds: 31698"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 71417.9140435688,
            "unit": "iter/sec",
            "range": "stddev: 0.000002029535281574236",
            "extra": "mean: 14.002089159170147 usec\nrounds: 46703"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 379.38961190925346,
            "unit": "iter/sec",
            "range": "stddev: 0.0010696159969701136",
            "extra": "mean: 2.635812812500493 msec\nrounds: 80"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 268.53305150831295,
            "unit": "iter/sec",
            "range": "stddev: 0.00012531763652655714",
            "extra": "mean: 3.7239363809525066 msec\nrounds: 21"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 260.83796549458077,
            "unit": "iter/sec",
            "range": "stddev: 0.00021883181127745608",
            "extra": "mean: 3.83379772995805 msec\nrounds: 237"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "23abdb2ac107e5f790c200a134786f7f28183e15",
          "message": "fix(mutation-test): fix mutmut export CLI command and eliminate surviving mutants in crypto module",
          "timestamp": "2026-11-01T03:28:06+03:00",
          "tree_id": "3c6f8e336d54e6d9441b46a51bfbb59808cc375f",
          "url": "https://github.com/stormsia/mailtmapi/commit/23abdb2ac107e5f790c200a134786f7f28183e15"
        },
        "date": 1793492914694,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62502.26858480179,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032942133227203206",
            "extra": "mean: 15.999419263369946 usec\nrounds: 706"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58509.9108074285,
            "unit": "iter/sec",
            "range": "stddev: 0.0000042172289448963345",
            "extra": "mean: 17.09112159290864 usec\nrounds: 16950"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73902.94091081942,
            "unit": "iter/sec",
            "range": "stddev: 0.000003192833083057095",
            "extra": "mean: 13.531261241778262 usec\nrounds: 25463"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49282.89159249089,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032229217728786517",
            "extra": "mean: 20.291017180338653 usec\nrounds: 32188"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 269.9085124967992,
            "unit": "iter/sec",
            "range": "stddev: 0.0004133871262199899",
            "extra": "mean: 3.7049591016950933 msec\nrounds: 59"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 179.76755233686973,
            "unit": "iter/sec",
            "range": "stddev: 0.0006274388861711946",
            "extra": "mean: 5.562739142857558 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 190.02492956266673,
            "unit": "iter/sec",
            "range": "stddev: 0.0005824731206855748",
            "extra": "mean: 5.262467415730411 msec\nrounds: 178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "d621d3ce336858e5045a2ecc737c534b39b29b52",
          "message": "feat(ci): add Semantic PR Title Gate, OpenAPI Breaking Changes Gate, .trivyignore, typos spellchecker, pre-commit config, and concurrency cancellation",
          "timestamp": "2026-11-01T03:42:22+03:00",
          "tree_id": "1a5a2e91c56fdf8cedbf1e9ac631255ae6d12b37",
          "url": "https://github.com/stormsia/mailtmapi/commit/d621d3ce336858e5045a2ecc737c534b39b29b52"
        },
        "date": 1793493781940,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60040.441404428326,
            "unit": "iter/sec",
            "range": "stddev: 0.0000046252175594226805",
            "extra": "mean: 16.655440509906782 usec\nrounds: 706"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 55791.46289980736,
            "unit": "iter/sec",
            "range": "stddev: 0.000004859150221530195",
            "extra": "mean: 17.92388921215136 usec\nrounds: 16157"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73961.58835377585,
            "unit": "iter/sec",
            "range": "stddev: 0.000002539688015122271",
            "extra": "mean: 13.520531701087359 usec\nrounds: 24873"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49607.71015600005,
            "unit": "iter/sec",
            "range": "stddev: 0.000003488542049994232",
            "extra": "mean: 20.15815680375745 usec\nrounds: 35892"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 256.8746931232673,
            "unit": "iter/sec",
            "range": "stddev: 0.00039311818019831517",
            "extra": "mean: 3.8929486896559586 msec\nrounds: 58"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 175.29709131910042,
            "unit": "iter/sec",
            "range": "stddev: 0.00029917123274664453",
            "extra": "mean: 5.70460121428746 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 182.79697067576802,
            "unit": "iter/sec",
            "range": "stddev: 0.000796537439745175",
            "extra": "mean: 5.470550175438778 msec\nrounds: 171"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "87a4fcd7fdf61be7a1a62c8ae55e5293a846b6bc",
          "message": "fix(ci): add GHSA-6v7p-g79w-8964 to .trivyignore and resolve ruff unused variable in openapi script",
          "timestamp": "2026-11-01T03:45:13+03:00",
          "tree_id": "3129bfe866906b92c786813d8a0f6a56c4ed961d",
          "url": "https://github.com/stormsia/mailtmapi/commit/87a4fcd7fdf61be7a1a62c8ae55e5293a846b6bc"
        },
        "date": 1793493938531,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 117577.35321736822,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018402269466840988",
            "extra": "mean: 8.50503921576866 usec\nrounds: 765"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 119283.41095739737,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010118125002867107",
            "extra": "mean: 8.38339541075963 usec\nrounds: 18783"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 142077.95787673094,
            "unit": "iter/sec",
            "range": "stddev: 0.00000138801135767902",
            "extra": "mean: 7.038389451427896 usec\nrounds: 22714"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 96349.25089112463,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015212604080680889",
            "extra": "mean: 10.378907887203061 usec\nrounds: 52414"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 562.7843967409838,
            "unit": "iter/sec",
            "range": "stddev: 0.00025214732900868497",
            "extra": "mean: 1.776879397849121 msec\nrounds: 93"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 359.74326408038064,
            "unit": "iter/sec",
            "range": "stddev: 0.0005534285216340733",
            "extra": "mean: 2.7797601785715744 msec\nrounds: 28"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 344.4419843951697,
            "unit": "iter/sec",
            "range": "stddev: 0.00025788674839246066",
            "extra": "mean: 2.903246541666433 msec\nrounds: 216"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "414961d4ba966d09ba8852f98e4402ebad3d1fa8",
          "message": "style: apply ruff format to check_openapi_breaking.py",
          "timestamp": "2026-11-01T03:46:11+03:00",
          "tree_id": "0a04aca5cb839d293ecbd3265cd3de554c059543",
          "url": "https://github.com/stormsia/mailtmapi/commit/414961d4ba966d09ba8852f98e4402ebad3d1fa8"
        },
        "date": 1793494000685,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 63023.51592353277,
            "unit": "iter/sec",
            "range": "stddev: 0.000003845240396642886",
            "extra": "mean: 15.867093184920256 usec\nrounds: 719"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 55816.80693256714,
            "unit": "iter/sec",
            "range": "stddev: 0.000005709179225416508",
            "extra": "mean: 17.915750738090594 usec\nrounds: 16597"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74000.1820959458,
            "unit": "iter/sec",
            "range": "stddev: 0.000002586640545734221",
            "extra": "mean: 13.513480260135553 usec\nrounds: 28445"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48919.02164883047,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031589003862522514",
            "extra": "mean: 20.441946022113616 usec\nrounds: 33347"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 265.8671497515989,
            "unit": "iter/sec",
            "range": "stddev: 0.0006343769660372077",
            "extra": "mean: 3.7612770172407735 msec\nrounds: 58"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 121.66929879762085,
            "unit": "iter/sec",
            "range": "stddev: 0.002384999745594168",
            "extra": "mean: 8.21900027272578 msec\nrounds: 11"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 120.62546592874607,
            "unit": "iter/sec",
            "range": "stddev: 0.0008462610076987243",
            "extra": "mean: 8.290123418803653 msec\nrounds: 117"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "e24e55283f92eb7c60936a915268ee9372b13b70",
          "message": "ci(dependabot): add --delete-branch flag to auto-merge step",
          "timestamp": "2026-11-01T03:51:37+03:00",
          "tree_id": "4d4f8c6deaa9c69a04eb354346011e8df00d18e6",
          "url": "https://github.com/stormsia/mailtmapi/commit/e24e55283f92eb7c60936a915268ee9372b13b70"
        },
        "date": 1793494327794,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60422.02207640207,
            "unit": "iter/sec",
            "range": "stddev: 0.0000048394509818649265",
            "extra": "mean: 16.55025710221227 usec\nrounds: 704"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58616.50238175219,
            "unit": "iter/sec",
            "range": "stddev: 0.000003847210861443177",
            "extra": "mean: 17.060042127510297 usec\nrounds: 17542"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73253.6124208015,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026122153533074885",
            "extra": "mean: 13.651203905898225 usec\nrounds: 32054"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48957.30901718911,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031886986144050837",
            "extra": "mean: 20.425959270941465 usec\nrounds: 34840"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 267.6114635866201,
            "unit": "iter/sec",
            "range": "stddev: 0.0007328113188763192",
            "extra": "mean: 3.7367607000001377 msec\nrounds: 60"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 186.11744978895965,
            "unit": "iter/sec",
            "range": "stddev: 0.0005684934500448945",
            "extra": "mean: 5.37295133333231 msec\nrounds: 15"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 191.23205039851302,
            "unit": "iter/sec",
            "range": "stddev: 0.0004463141564701881",
            "extra": "mean: 5.22924895652207 msec\nrounds: 184"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "cddfd906c3d54f685bd1e29802cf25186cbbb842",
          "message": "feat(ci): implement executive Step Summary dashboard for pipeline results",
          "timestamp": "2026-11-01T03:58:30+03:00",
          "tree_id": "f6223e211f028d39c7c0384c0263fb42c6e0e6fd",
          "url": "https://github.com/stormsia/mailtmapi/commit/cddfd906c3d54f685bd1e29802cf25186cbbb842"
        },
        "date": 1793494737193,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61387.59874501444,
            "unit": "iter/sec",
            "range": "stddev: 0.000004057902985670632",
            "extra": "mean: 16.289935108126617 usec\nrounds: 601"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59056.55165319657,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032553651718844656",
            "extra": "mean: 16.93292229238841 usec\nrounds: 17257"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73907.96212855859,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023186301174013064",
            "extra": "mean: 13.5303419442219 usec\nrounds: 25162"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49042.91032477519,
            "unit": "iter/sec",
            "range": "stddev: 0.000003352395374033606",
            "extra": "mean: 20.390307046986692 usec\nrounds: 42912"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 276.03177857986293,
            "unit": "iter/sec",
            "range": "stddev: 0.00019411920913876157",
            "extra": "mean: 3.6227712807012 msec\nrounds: 57"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 178.36812810713192,
            "unit": "iter/sec",
            "range": "stddev: 0.0005882523774225463",
            "extra": "mean: 5.606382769232054 msec\nrounds: 13"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 189.0288069374861,
            "unit": "iter/sec",
            "range": "stddev: 0.0006639945757121719",
            "extra": "mean: 5.290198971264263 msec\nrounds: 174"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "0a9daafa981a6af7f18c57e8639026bdd9fa6879",
          "message": "style(ci): translate dashboard to English, expand quality gates, and fix benchmark links",
          "timestamp": "2026-11-01T04:03:32+03:00",
          "tree_id": "1f8fbe9a0dd9c8558e5d9bc83259eca5b3311392",
          "url": "https://github.com/stormsia/mailtmapi/commit/0a9daafa981a6af7f18c57e8639026bdd9fa6879"
        },
        "date": 1793495039891,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 55719.20988177347,
            "unit": "iter/sec",
            "range": "stddev: 0.000007632682305111415",
            "extra": "mean: 17.94713173646624 usec\nrounds: 501"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59783.08261686575,
            "unit": "iter/sec",
            "range": "stddev: 0.000003442777353175944",
            "extra": "mean: 16.727140124385024 usec\nrounds: 16728"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73892.43653198406,
            "unit": "iter/sec",
            "range": "stddev: 0.000002367843151981577",
            "extra": "mean: 13.533184814756432 usec\nrounds: 15897"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49010.922625814135,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035587601836296413",
            "extra": "mean: 20.4036150805555 usec\nrounds: 32386"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 271.90825522925655,
            "unit": "iter/sec",
            "range": "stddev: 0.0003175002046056462",
            "extra": "mean: 3.677711068966481 msec\nrounds: 58"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 185.11630592175982,
            "unit": "iter/sec",
            "range": "stddev: 0.0001455587126355473",
            "extra": "mean: 5.402009266664247 msec\nrounds: 15"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 190.13947912133608,
            "unit": "iter/sec",
            "range": "stddev: 0.00042741143020195944",
            "extra": "mean: 5.259297041420091 msec\nrounds: 169"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "8b09a54c57809686f2c61ec541d77530d6e7ea47",
          "message": "ci(pre-commit): add uv lock consistency check hook",
          "timestamp": "2026-11-01T04:06:36+03:00",
          "tree_id": "8f6b1342e8a975ed791f3aae7f8991d5b04eb8e5",
          "url": "https://github.com/stormsia/mailtmapi/commit/8b09a54c57809686f2c61ec541d77530d6e7ea47"
        },
        "date": 1793495224586,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62566.94933239733,
            "unit": "iter/sec",
            "range": "stddev: 0.000003443669663221524",
            "extra": "mean: 15.982879310406101 usec\nrounds: 754"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59419.950376288514,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035158080098141846",
            "extra": "mean: 16.829364441863436 usec\nrounds: 17380"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73451.34197308774,
            "unit": "iter/sec",
            "range": "stddev: 0.000002612757965809852",
            "extra": "mean: 13.614455136386695 usec\nrounds: 25845"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47382.18605953655,
            "unit": "iter/sec",
            "range": "stddev: 0.0000045332187000238056",
            "extra": "mean: 21.104978118643206 usec\nrounds: 33316"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 268.63398167867905,
            "unit": "iter/sec",
            "range": "stddev: 0.0003446499986305414",
            "extra": "mean: 3.7225372372886514 msec\nrounds: 59"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 185.43515635461412,
            "unit": "iter/sec",
            "range": "stddev: 0.00010989243637346062",
            "extra": "mean: 5.392720666666169 msec\nrounds: 15"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 188.48409562949172,
            "unit": "iter/sec",
            "range": "stddev: 0.00040175307873606723",
            "extra": "mean: 5.305487429378269 msec\nrounds: 177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "fe84f7112bd1c4b0fe7e01c9b26434e1f0b6b871",
          "message": "feat(ci): add PR performance regression gate, zizmor audit, semver check, and clean commit lint",
          "timestamp": "2026-11-01T04:24:37+03:00",
          "tree_id": "05c3d6c2d27d506f3aa95ef89f243623da7573a3",
          "url": "https://github.com/stormsia/mailtmapi/commit/fe84f7112bd1c4b0fe7e01c9b26434e1f0b6b871"
        },
        "date": 1793496306433,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62088.08901628811,
            "unit": "iter/sec",
            "range": "stddev: 0.000003914936422926325",
            "extra": "mean: 16.106148793493407 usec\nrounds: 746"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59576.77423541466,
            "unit": "iter/sec",
            "range": "stddev: 0.000003362392742400289",
            "extra": "mean: 16.785064529485094 usec\nrounds: 16938"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 72988.87442622708,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025711819994100356",
            "extra": "mean: 13.700718196589564 usec\nrounds: 26483"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48647.280732300336,
            "unit": "iter/sec",
            "range": "stddev: 0.000003186698762505049",
            "extra": "mean: 20.55613355868481 usec\nrounds: 36980"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 257.54047609139644,
            "unit": "iter/sec",
            "range": "stddev: 0.0005948986890298578",
            "extra": "mean: 3.8828847999998186 msec\nrounds: 55"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 181.09339899813926,
            "unit": "iter/sec",
            "range": "stddev: 0.00015016352275996054",
            "extra": "mean: 5.522012428571595 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 189.36959801064233,
            "unit": "iter/sec",
            "range": "stddev: 0.0004403397963191514",
            "extra": "mean: 5.280678686046539 msec\nrounds: 172"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "487b59aa30681f5bf26cbeb55956f5363b955dbd",
          "message": "feat(test-sender): add autonomous test email dispatcher with primary and fallback providers",
          "timestamp": "2026-11-01T04:29:18+03:00",
          "tree_id": "c3971cff89d9c3b31ac8e255a935f293273ee2a2",
          "url": "https://github.com/stormsia/mailtmapi/commit/487b59aa30681f5bf26cbeb55956f5363b955dbd"
        },
        "date": 1793496588332,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 98736.85573015954,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017320985799555558",
            "extra": "mean: 10.127930372149233 usec\nrounds: 833"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 94211.30801817818,
            "unit": "iter/sec",
            "range": "stddev: 0.000004100267207548413",
            "extra": "mean: 10.614437067438324 usec\nrounds: 23406"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 103150.57563969074,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019447440608938086",
            "extra": "mean: 9.694565384618326 usec\nrounds: 40560"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 67106.22801421248,
            "unit": "iter/sec",
            "range": "stddev: 0.000003057208386794211",
            "extra": "mean: 14.901746523261735 usec\nrounds: 34587"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 339.9884183207002,
            "unit": "iter/sec",
            "range": "stddev: 0.00035678939176486994",
            "extra": "mean: 2.9412766615383115 msec\nrounds: 65"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 222.50768722338412,
            "unit": "iter/sec",
            "range": "stddev: 0.0008082466355594212",
            "extra": "mean: 4.494226750000152 msec\nrounds: 20"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 239.13543818694555,
            "unit": "iter/sec",
            "range": "stddev: 0.00039690845489279137",
            "extra": "mean: 4.181730686098662 msec\nrounds: 223"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "177bb4896caf25d0575577b2a1ef712a60e17788",
          "message": "fix(ci): grant issues:write and map env in pr-benchmark workflow",
          "timestamp": "2026-11-01T04:33:41+03:00",
          "tree_id": "374602800c96bb4b7f22766689d9d7a4f13698db",
          "url": "https://github.com/stormsia/mailtmapi/commit/177bb4896caf25d0575577b2a1ef712a60e17788"
        },
        "date": 1793496851522,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 63502.43811320765,
            "unit": "iter/sec",
            "range": "stddev: 0.000004232750189768899",
            "extra": "mean: 15.74742686599325 usec\nrounds: 670"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58969.84081729016,
            "unit": "iter/sec",
            "range": "stddev: 0.000004094409885548951",
            "extra": "mean: 16.957820915582268 usec\nrounds: 15596"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73819.55468730441,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023530766168175154",
            "extra": "mean: 13.54654609115356 usec\nrounds: 23703"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47914.72808981526,
            "unit": "iter/sec",
            "range": "stddev: 0.000004623022639191489",
            "extra": "mean: 20.870409576894996 usec\nrounds: 35356"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 271.6920413057553,
            "unit": "iter/sec",
            "range": "stddev: 0.00039967422786941413",
            "extra": "mean: 3.6806378103458153 msec\nrounds: 58"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 184.95470373432443,
            "unit": "iter/sec",
            "range": "stddev: 0.00016337856882500226",
            "extra": "mean: 5.406729214286088 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 188.66850605517917,
            "unit": "iter/sec",
            "range": "stddev: 0.000466009178524528",
            "extra": "mean: 5.30030168208113 msec\nrounds: 173"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "f7cafcd8e67f15622d82a24e651481a3381e70a1",
          "message": "fix(ci): allow credential persistence for git fetch in commit-lint and pr-benchmark",
          "timestamp": "2026-11-01T04:40:46+03:00",
          "tree_id": "1de393ee12ba288d0bed888d900129ed82a004c5",
          "url": "https://github.com/stormsia/mailtmapi/commit/f7cafcd8e67f15622d82a24e651481a3381e70a1"
        },
        "date": 1793497282961,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89600.49683516531,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015591696593614662",
            "extra": "mean: 11.160652399502457 usec\nrounds: 771"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85828.02721383113,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013996020562574798",
            "extra": "mean: 11.651205701240336 usec\nrounds: 19645"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 103409.63104912465,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016142485706747006",
            "extra": "mean: 9.67027915924921 usec\nrounds: 27024"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 68797.81886082608,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023413351459366476",
            "extra": "mean: 14.5353445292058 usec\nrounds: 46922"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 398.797147035535,
            "unit": "iter/sec",
            "range": "stddev: 0.000261240963317285",
            "extra": "mean: 2.5075405063288847 msec\nrounds: 79"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 270.95759238852236,
            "unit": "iter/sec",
            "range": "stddev: 0.00008535764241200145",
            "extra": "mean: 3.6906144285712204 msec\nrounds: 21"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 257.65056499522495,
            "unit": "iter/sec",
            "range": "stddev: 0.0002670253518590802",
            "extra": "mean: 3.881225721428296 msec\nrounds: 140"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "d776d91e5655323ab60be6a6158857a8a5f97065",
          "message": "fix(ci): checkout PR head ref in commit-lint workflow",
          "timestamp": "2026-11-01T04:42:55+03:00",
          "tree_id": "1af272397ab3940bd8caf24d49f8051ac8468eda",
          "url": "https://github.com/stormsia/mailtmapi/commit/d776d91e5655323ab60be6a6158857a8a5f97065"
        },
        "date": 1793497409386,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 59647.97413982264,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036571145135854676",
            "extra": "mean: 16.765028727645795 usec\nrounds: 731"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57753.98618297915,
            "unit": "iter/sec",
            "range": "stddev: 0.0000041276573762416245",
            "extra": "mean: 17.31482216364683 usec\nrounds: 15548"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71290.85048556118,
            "unit": "iter/sec",
            "range": "stddev: 0.000007978968179428316",
            "extra": "mean: 14.027045450980191 usec\nrounds: 25522"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48686.949233270665,
            "unit": "iter/sec",
            "range": "stddev: 0.000004140702670304225",
            "extra": "mean: 20.539385107264863 usec\nrounds: 32996"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 253.27243877993493,
            "unit": "iter/sec",
            "range": "stddev: 0.00046102494215084593",
            "extra": "mean: 3.9483174909090155 msec\nrounds: 55"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 169.43306107701832,
            "unit": "iter/sec",
            "range": "stddev: 0.00016009775743216852",
            "extra": "mean: 5.902035846153042 msec\nrounds: 13"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 187.83172738455642,
            "unit": "iter/sec",
            "range": "stddev: 0.0005218029905140201",
            "extra": "mean: 5.3239141966290635 msec\nrounds: 178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "d3b22d5023de48eca70046c6e5c0df67c2304300",
          "message": "perf(ci): ignore sub-millisecond jitter in PR benchmark comparisons",
          "timestamp": "2026-11-01T04:45:07+03:00",
          "tree_id": "1b3e390f1fb3253f111d5c63c9391efbf4c774c1",
          "url": "https://github.com/stormsia/mailtmapi/commit/d3b22d5023de48eca70046c6e5c0df67c2304300"
        },
        "date": 1793497544253,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62469.69161133457,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036261197845255247",
            "extra": "mean: 16.00776271190298 usec\nrounds: 708"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59225.44746609396,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036213781728889066",
            "extra": "mean: 16.884633933285034 usec\nrounds: 17057"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 72967.13433453659,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025519911518619548",
            "extra": "mean: 13.704800238080379 usec\nrounds: 27718"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48547.616528362596,
            "unit": "iter/sec",
            "range": "stddev: 0.000004077246778577108",
            "extra": "mean: 20.598333584837842 usec\nrounds: 37106"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 268.236264047112,
            "unit": "iter/sec",
            "range": "stddev: 0.0003426699657414151",
            "extra": "mean: 3.728056694915657 msec\nrounds: 59"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 184.06783434717815,
            "unit": "iter/sec",
            "range": "stddev: 0.00012686707652808372",
            "extra": "mean: 5.43277973333384 msec\nrounds: 15"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 185.49768750256322,
            "unit": "iter/sec",
            "range": "stddev: 0.0008085732944764109",
            "extra": "mean: 5.390902784090945 msec\nrounds: 176"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "b14b506d94b03ded050cc87f470befe7f84b76fe",
          "message": "feat(ci): add PR diff coverage gate, PR size labeler, lychee link checker, and smart path filtering",
          "timestamp": "2026-11-01T05:02:56+03:00",
          "tree_id": "efa342f68cbf17396b3d198e284e7529e1bba8d1",
          "url": "https://github.com/stormsia/mailtmapi/commit/b14b506d94b03ded050cc87f470befe7f84b76fe"
        },
        "date": 1793498615105,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 80762.17865856763,
            "unit": "iter/sec",
            "range": "stddev: 0.000002702036412002755",
            "extra": "mean: 12.382033479156462 usec\nrounds: 687"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 80777.4080986441,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020988299121430886",
            "extra": "mean: 12.37969902152364 usec\nrounds: 20440"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 85547.25620700659,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031381185787496605",
            "extra": "mean: 11.689445627340843 usec\nrounds: 28461"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 59743.023675409575,
            "unit": "iter/sec",
            "range": "stddev: 0.000002585181354047111",
            "extra": "mean: 16.738356020162456 usec\nrounds: 37981"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 303.66138844166,
            "unit": "iter/sec",
            "range": "stddev: 0.0003118973880793907",
            "extra": "mean: 3.293141762710875 msec\nrounds: 59"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 213.1381527802507,
            "unit": "iter/sec",
            "range": "stddev: 0.00010774932036924472",
            "extra": "mean: 4.691792562502961 msec\nrounds: 16"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 211.38263526255741,
            "unit": "iter/sec",
            "range": "stddev: 0.00039080121662024304",
            "extra": "mean: 4.7307575608464925 msec\nrounds: 189"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "e3c00600717aceda0ffb2d7022ea8344e15e0026",
          "message": "fix(ci): use native git diff for change detection without external actions",
          "timestamp": "2026-11-01T05:05:58+03:00",
          "tree_id": "0c34f1923f908323cc72dca2d4a2b5a20c779c5e",
          "url": "https://github.com/stormsia/mailtmapi/commit/e3c00600717aceda0ffb2d7022ea8344e15e0026"
        },
        "date": 1793498792965,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 128165.83207955242,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015501091883426935",
            "extra": "mean: 7.80239150930102 usec\nrounds: 848"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 128974.05929606908,
            "unit": "iter/sec",
            "range": "stddev: 7.012267769296996e-7",
            "extra": "mean: 7.753497140881867 usec\nrounds: 25882"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 149974.47363592422,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012420863998959546",
            "extra": "mean: 6.667801364834824 usec\nrounds: 30040"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 100740.70561036358,
            "unit": "iter/sec",
            "range": "stddev: 0.00000159116765230226",
            "extra": "mean: 9.926474049801833 usec\nrounds: 52832"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 582.7966662491247,
            "unit": "iter/sec",
            "range": "stddev: 0.00025466607174036",
            "extra": "mean: 1.7158643106797318 msec\nrounds: 103"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 379.1429687603189,
            "unit": "iter/sec",
            "range": "stddev: 0.0005496921524715954",
            "extra": "mean: 2.63752748275853 msec\nrounds: 29"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 361.83658393066247,
            "unit": "iter/sec",
            "range": "stddev: 0.00018017587102755288",
            "extra": "mean: 2.7636785344834744 msec\nrounds: 290"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "54f2972a0327d7bf35a37f951ac19ceeb79d7ef8",
          "message": "fix(ci): pass --yes to npx biome and htmlhint to prevent non-interactive prompts",
          "timestamp": "2026-11-01T05:10:12+03:00",
          "tree_id": "44be040ed538f087cda1c9b155835127b6e17952",
          "url": "https://github.com/stormsia/mailtmapi/commit/54f2972a0327d7bf35a37f951ac19ceeb79d7ef8"
        },
        "date": 1793499052814,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60264.55623613708,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034692478901748806",
            "extra": "mean: 16.593501428628446 usec\nrounds: 700"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57353.86130122924,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030720065837861336",
            "extra": "mean: 17.435617712779305 usec\nrounds: 17016"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 70505.28055737667,
            "unit": "iter/sec",
            "range": "stddev: 0.000005500211199427348",
            "extra": "mean: 14.18333480974106 usec\nrounds: 30931"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48078.29226922716,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037284033612926355",
            "extra": "mean: 20.799407649511227 usec\nrounds: 34878"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 268.9895326142632,
            "unit": "iter/sec",
            "range": "stddev: 0.000348607593956538",
            "extra": "mean: 3.717616779661168 msec\nrounds: 59"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 186.2654657546767,
            "unit": "iter/sec",
            "range": "stddev: 0.00010448126112247162",
            "extra": "mean: 5.368681714285474 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 189.0720575517683,
            "unit": "iter/sec",
            "range": "stddev: 0.0005047331068836719",
            "extra": "mean: 5.288988827586002 msec\nrounds: 174"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "362a2966dc3b69e6c40693f0515a9df221c9372a",
          "message": "fix(ci): check existing static JS files with node --check",
          "timestamp": "2026-11-01T05:13:47+03:00",
          "tree_id": "de6e1b465cd88a474cb3a2e201269ffd13c5b4c2",
          "url": "https://github.com/stormsia/mailtmapi/commit/362a2966dc3b69e6c40693f0515a9df221c9372a"
        },
        "date": 1793499258447,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 120144.08091841203,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016474379713412606",
            "extra": "mean: 8.323339713082365 usec\nrounds: 836"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 114644.44098073925,
            "unit": "iter/sec",
            "range": "stddev: 0.000005714519503538985",
            "extra": "mean: 8.72262092645211 usec\nrounds: 23444"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 144172.41125581056,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013014922246613507",
            "extra": "mean: 6.936139801571759 usec\nrounds: 29735"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 98991.55847745188,
            "unit": "iter/sec",
            "range": "stddev: 0.000001546007959645035",
            "extra": "mean: 10.101871466421839 usec\nrounds: 41919"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 558.3052910454296,
            "unit": "iter/sec",
            "range": "stddev: 0.00015690616863922404",
            "extra": "mean: 1.7911347358494394 msec\nrounds: 106"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 355.5623094161083,
            "unit": "iter/sec",
            "range": "stddev: 0.0006586111973743131",
            "extra": "mean: 2.812446576922521 msec\nrounds: 26"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 339.58527810777736,
            "unit": "iter/sec",
            "range": "stddev: 0.00015248284755364828",
            "extra": "mean: 2.9447684115523427 msec\nrounds: 277"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "54304bd775dbe39e446a2645ce7b7abbbf833afe",
          "message": "feat(ci): publish executive test & quality dashboard and openapi changes to PR",
          "timestamp": "2026-11-01T05:23:15+03:00",
          "tree_id": "28ae6a353ffc27223ef9502c85ff50c668e9386f",
          "url": "https://github.com/stormsia/mailtmapi/commit/54304bd775dbe39e446a2645ce7b7abbbf833afe"
        },
        "date": 1793499836676,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 63291.96957895688,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035191646649462237",
            "extra": "mean: 15.799792717028621 usec\nrounds: 714"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59567.733107390835,
            "unit": "iter/sec",
            "range": "stddev: 0.000003263610680421688",
            "extra": "mean: 16.787612148966023 usec\nrounds: 17022"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73778.85740540242,
            "unit": "iter/sec",
            "range": "stddev: 0.00000243444477814342",
            "extra": "mean: 13.554018524645457 usec\nrounds: 27153"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49581.73527207273,
            "unit": "iter/sec",
            "range": "stddev: 0.000007562175196509221",
            "extra": "mean: 20.168717260754228 usec\nrounds: 30636"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 268.6199635939514,
            "unit": "iter/sec",
            "range": "stddev: 0.00023065023065318058",
            "extra": "mean: 3.722731499999791 msec\nrounds: 60"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 173.03904368934616,
            "unit": "iter/sec",
            "range": "stddev: 0.0008235853032597881",
            "extra": "mean: 5.779042571428456 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 188.3099866685032,
            "unit": "iter/sec",
            "range": "stddev: 0.0005750851920051555",
            "extra": "mean: 5.310392813952976 msec\nrounds: 172"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "4625f2b7a4f6b6fb737e79ad8105d8b4bce5873d",
          "message": "fix(openapi): update existing sticky comment even when schema changes are resolved",
          "timestamp": "2026-11-01T05:28:41+03:00",
          "tree_id": "559fb5594e43633fa05e915276fdb2155b48c684",
          "url": "https://github.com/stormsia/mailtmapi/commit/4625f2b7a4f6b6fb737e79ad8105d8b4bce5873d"
        },
        "date": 1793500168068,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 125186.3747744107,
            "unit": "iter/sec",
            "range": "stddev: 0.000002685727043158344",
            "extra": "mean: 7.988089772565326 usec\nrounds: 880"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 101489.84540134201,
            "unit": "iter/sec",
            "range": "stddev: 0.000010260740116682867",
            "extra": "mean: 9.85320251543882 usec\nrounds: 8587"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 148017.75016732092,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012061082355714805",
            "extra": "mean: 6.755946492022671 usec\nrounds: 36574"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 98869.59162575183,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019249237542137614",
            "extra": "mean: 10.11433327028669 usec\nrounds: 52885"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 575.7848978175145,
            "unit": "iter/sec",
            "range": "stddev: 0.00020244703485294773",
            "extra": "mean: 1.7367596888880774 msec\nrounds: 135"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 375.030498273616,
            "unit": "iter/sec",
            "range": "stddev: 0.00020369645117717807",
            "extra": "mean: 2.6664498076911514 msec\nrounds: 26"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 355.9582691630311,
            "unit": "iter/sec",
            "range": "stddev: 0.0001804941519659551",
            "extra": "mean: 2.8093180763894368 msec\nrounds: 288"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "6539dd55dbcf20e3a3392429ab1c9fe38d484481",
          "message": "feat(health): add live provider & email delivery verification suite with automated alerting",
          "timestamp": "2026-11-01T05:45:41+03:00",
          "tree_id": "7029765d13c925a329c318d5459bdb62f20ecf88",
          "url": "https://github.com/stormsia/mailtmapi/commit/6539dd55dbcf20e3a3392429ab1c9fe38d484481"
        },
        "date": 1793501186959,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 92683.50498228364,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021676964310198882",
            "extra": "mean: 10.789406380252332 usec\nrounds: 721"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 87019.00515091156,
            "unit": "iter/sec",
            "range": "stddev: 0.000006960293240868152",
            "extra": "mean: 11.491742502293185 usec\nrounds: 22307"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 99095.60774281574,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018038994617915593",
            "extra": "mean: 10.091264615837611 usec\nrounds: 30720"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 64801.84366198997,
            "unit": "iter/sec",
            "range": "stddev: 0.000002675790011941942",
            "extra": "mean: 15.431659710425148 usec\nrounds: 34741"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 329.20445767587097,
            "unit": "iter/sec",
            "range": "stddev: 0.0004404987198885672",
            "extra": "mean: 3.037625939392907 msec\nrounds: 66"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 208.6299452309772,
            "unit": "iter/sec",
            "range": "stddev: 0.000718212999732712",
            "extra": "mean: 4.793175777776702 msec\nrounds: 18"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 230.96910901087585,
            "unit": "iter/sec",
            "range": "stddev: 0.0003610249038322042",
            "extra": "mean: 4.329583312168867 msec\nrounds: 189"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "9b21f9ab040ec8df31289ad850f80d8291ca22d9",
          "message": "feat(health): enable e2e email delivery testing for all 7 public providers",
          "timestamp": "2026-11-01T05:56:10+03:00",
          "tree_id": "86dcad97a2699c4caa0eebe01ebc79220a5cda5b",
          "url": "https://github.com/stormsia/mailtmapi/commit/9b21f9ab040ec8df31289ad850f80d8291ca22d9"
        },
        "date": 1793501812571,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 80433.9850007886,
            "unit": "iter/sec",
            "range": "stddev: 0.000003145544525152943",
            "extra": "mean: 12.432555716221144 usec\nrounds: 691"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 77742.7542838647,
            "unit": "iter/sec",
            "range": "stddev: 0.000002378744546871968",
            "extra": "mean: 12.86293506335866 usec\nrounds: 16493"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 86689.00879375523,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020812129680677005",
            "extra": "mean: 11.535487761535421 usec\nrounds: 25330"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 57802.69563578743,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025795556712046716",
            "extra": "mean: 17.300231226255637 usec\nrounds: 33491"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 301.9930748993787,
            "unit": "iter/sec",
            "range": "stddev: 0.0005046533911368103",
            "extra": "mean: 3.311334209677459 msec\nrounds: 62"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 206.90987201931043,
            "unit": "iter/sec",
            "range": "stddev: 0.00030517510112015763",
            "extra": "mean: 4.833022176470499 msec\nrounds: 17"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 205.1771843172843,
            "unit": "iter/sec",
            "range": "stddev: 0.00040416057275203935",
            "extra": "mean: 4.873836256830625 msec\nrounds: 183"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "198cdd686879338f86f64c657794f37723a868a6",
          "message": "feat(health): treat delivery failures as degradation for automated issue alerting and status tracking",
          "timestamp": "2026-11-01T06:01:25+03:00",
          "tree_id": "c2f19e074b40e9395b101075d426b76731cc09bd",
          "url": "https://github.com/stormsia/mailtmapi/commit/198cdd686879338f86f64c657794f37723a868a6"
        },
        "date": 1793502122299,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89950.1494852222,
            "unit": "iter/sec",
            "range": "stddev: 0.00000178343813867025",
            "extra": "mean: 11.117268906421204 usec\nrounds: 833"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 86147.4638735097,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012826190308891142",
            "extra": "mean: 11.608002778448588 usec\nrounds: 21595"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 103625.84320191546,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017109867362309323",
            "extra": "mean: 9.650102417516596 usec\nrounds: 36361"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 69147.60152639875,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019994707336127548",
            "extra": "mean: 14.461817589120948 usec\nrounds: 31155"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 378.8427108975928,
            "unit": "iter/sec",
            "range": "stddev: 0.00046770809209133705",
            "extra": "mean: 2.6396178974400697 msec\nrounds: 78"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 259.38651236114475,
            "unit": "iter/sec",
            "range": "stddev: 0.00011777260529535814",
            "extra": "mean: 3.85525057142407 msec\nrounds: 21"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 259.374899657882,
            "unit": "iter/sec",
            "range": "stddev: 0.00021685220591821224",
            "extra": "mean: 3.8554231782605393 msec\nrounds: 230"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "dc152bfeea9050318836ed2b0e694be959a15741",
          "message": "feat(providers): centralize public provider registry and automate live health testing discovery",
          "timestamp": "2026-11-01T06:10:14+03:00",
          "tree_id": "071b86031d575508235621699b44022af22ee803",
          "url": "https://github.com/stormsia/mailtmapi/commit/dc152bfeea9050318836ed2b0e694be959a15741"
        },
        "date": 1793502658912,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89329.79815927902,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019925226915785585",
            "extra": "mean: 11.194472847872726 usec\nrounds: 755"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 84776.7074870666,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013340697156116639",
            "extra": "mean: 11.795692822259683 usec\nrounds: 17192"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 104070.24880701394,
            "unit": "iter/sec",
            "range": "stddev: 0.000001745568432395865",
            "extra": "mean: 9.608894102428664 usec\nrounds: 29368"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 67733.33895755441,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020547082197065393",
            "extra": "mean: 14.763778301652266 usec\nrounds: 41570"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 330.89177484120626,
            "unit": "iter/sec",
            "range": "stddev: 0.0004877996754194035",
            "extra": "mean: 3.0221361666662654 msec\nrounds: 66"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 216.2420717547819,
            "unit": "iter/sec",
            "range": "stddev: 0.00026446831970856275",
            "extra": "mean: 4.624446999999141 msec\nrounds: 19"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 225.3641077891866,
            "unit": "iter/sec",
            "range": "stddev: 0.0007222039946680621",
            "extra": "mean: 4.437263811926231 msec\nrounds: 218"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "b9d98c194ed4093829072cd6d0808238c1f4e319",
          "message": "docs(providers): enhance guide with live test suite, factories, and issue automation details",
          "timestamp": "2026-11-01T06:12:10+03:00",
          "tree_id": "a4c7885c516f5fea4b99fcaa444012266ca4607a",
          "url": "https://github.com/stormsia/mailtmapi/commit/b9d98c194ed4093829072cd6d0808238c1f4e319"
        },
        "date": 1793502772842,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62174.1440930666,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036113723676415043",
            "extra": "mean: 16.083856313375705 usec\nrounds: 689"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58665.495673796315,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033912782755848243",
            "extra": "mean: 17.045794781320883 usec\nrounds: 16441"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73011.50275917613,
            "unit": "iter/sec",
            "range": "stddev: 0.000007589506659654255",
            "extra": "mean: 13.696471955911347 usec\nrounds: 21591"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49000.84229174462,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030234695043488965",
            "extra": "mean: 20.407812462613 usec\nrounds: 28421"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 245.98543936150458,
            "unit": "iter/sec",
            "range": "stddev: 0.0005224597973829849",
            "extra": "mean: 4.06528127272762 msec\nrounds: 55"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 169.84273593842428,
            "unit": "iter/sec",
            "range": "stddev: 0.0003809630434083571",
            "extra": "mean: 5.887799642856351 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 177.08792564187073,
            "unit": "iter/sec",
            "range": "stddev: 0.0004062339372171949",
            "extra": "mean: 5.646912381944801 msec\nrounds: 144"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "1b8d3cd5e7578879a4d6e14fadcf5c13dac6e025",
          "message": "feat(health): add fault injection simulation parameters for e2e alert testing",
          "timestamp": "2026-11-01T06:30:36+03:00",
          "tree_id": "1191cad60a33e295ed2de55fbb3402174c8b4a58",
          "url": "https://github.com/stormsia/mailtmapi/commit/1b8d3cd5e7578879a4d6e14fadcf5c13dac6e025"
        },
        "date": 1793503882907,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61713.416917843395,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037739197737897668",
            "extra": "mean: 16.203931818120846 usec\nrounds: 616"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59216.63580070801,
            "unit": "iter/sec",
            "range": "stddev: 0.0000042742150728920385",
            "extra": "mean: 16.887146432388917 usec\nrounds: 15024"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74871.96836350765,
            "unit": "iter/sec",
            "range": "stddev: 0.000002529479350236879",
            "extra": "mean: 13.35613343494515 usec\nrounds: 26897"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 50081.39595051666,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032527925825241148",
            "extra": "mean: 19.96749453605603 usec\nrounds: 37793"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 227.96334531780496,
            "unit": "iter/sec",
            "range": "stddev: 0.0009025901449544476",
            "extra": "mean: 4.38667014035039 msec\nrounds: 57"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 156.18110774639564,
            "unit": "iter/sec",
            "range": "stddev: 0.00027603661060645197",
            "extra": "mean: 6.402823071429253 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 181.7272226792326,
            "unit": "iter/sec",
            "range": "stddev: 0.00045681241746059963",
            "extra": "mean: 5.502752891156565 msec\nrounds: 147"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "54d38d8e9bf6a06006e1dcb277b972485be2b285",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-01T03:36:55Z",
          "url": "https://github.com/stormsia/mailtmapi/commit/54d38d8e9bf6a06006e1dcb277b972485be2b285"
        },
        "date": 1793523312473,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62517.93498494458,
            "unit": "iter/sec",
            "range": "stddev: 0.000003869731661786965",
            "extra": "mean: 15.99540996101067 usec\nrounds: 522"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 60596.33907879234,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033800170858038083",
            "extra": "mean: 16.50264711040906 usec\nrounds: 18238"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74827.46719137504,
            "unit": "iter/sec",
            "range": "stddev: 0.000002557218552474662",
            "extra": "mean: 13.364076555504003 usec\nrounds: 30553"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49922.00384490172,
            "unit": "iter/sec",
            "range": "stddev: 0.000003390788802871423",
            "extra": "mean: 20.031247205276696 usec\nrounds: 39360"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 262.16153162709304,
            "unit": "iter/sec",
            "range": "stddev: 0.0005500436387739004",
            "extra": "mean: 3.8144421639343795 msec\nrounds: 61"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 185.30689210449506,
            "unit": "iter/sec",
            "range": "stddev: 0.00011725308671587023",
            "extra": "mean: 5.396453357148191 msec\nrounds: 14"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 192.47610419537207,
            "unit": "iter/sec",
            "range": "stddev: 0.0005030845803864914",
            "extra": "mean: 5.19545012707112 msec\nrounds: 181"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "551b3412ccc9d1444beb2e8c7243660909060bb3",
          "message": "feat(ci): expand performance benchmarks and smart diff-mutation testing",
          "timestamp": "2026-11-01T18:00:32+03:00",
          "tree_id": "ec300e5c1affbd321a6352229fcf2be46242755f",
          "url": "https://github.com/stormsia/mailtmapi/commit/551b3412ccc9d1444beb2e8c7243660909060bb3"
        },
        "date": 1793545275288,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60527.641881122494,
            "unit": "iter/sec",
            "range": "stddev: 0.000005380807721082351",
            "extra": "mean: 16.521377157960657 usec\nrounds: 753"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 60290.70499065737,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030376493694272538",
            "extra": "mean: 16.586304641071283 usec\nrounds: 17496"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 76440.07444253768,
            "unit": "iter/sec",
            "range": "stddev: 0.000002393466756712954",
            "extra": "mean: 13.082143199006566 usec\nrounds: 25489"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 50957.54166120702,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034887433331541453",
            "extra": "mean: 19.624180590353724 usec\nrounds: 37909"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 395157.6991812212,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013987352060377788",
            "extra": "mean: 2.5306352427702423 usec\nrounds: 31388"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4776.746071583636,
            "unit": "iter/sec",
            "range": "stddev: 0.000016846675223959053",
            "extra": "mean: 209.34753177458936 usec\nrounds: 3336"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96481.10953462089,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014882216023083096",
            "extra": "mean: 10.364723258506515 usec\nrounds: 48034"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102067.4300524114,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014274482651587155",
            "extra": "mean: 9.79744468422985 usec\nrounds: 45412"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 194341.92315471882,
            "unit": "iter/sec",
            "range": "stddev: 0.000001712902868967128",
            "extra": "mean: 5.145570156799794 usec\nrounds: 24488"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1175835.6516951271,
            "unit": "iter/sec",
            "range": "stddev: 4.987572981959358e-7",
            "extra": "mean: 850.4589893650221 nsec\nrounds: 30931"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 272.14099213992625,
            "unit": "iter/sec",
            "range": "stddev: 0.0004953567392094963",
            "extra": "mean: 3.674565864321652 msec\nrounds: 199"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 172.33857307560584,
            "unit": "iter/sec",
            "range": "stddev: 0.0014564316712007731",
            "extra": "mean: 5.802531506172416 msec\nrounds: 162"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 221.0949868480648,
            "unit": "iter/sec",
            "range": "stddev: 0.0016359332567329253",
            "extra": "mean: 4.522942895522069 msec\nrounds: 134"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 212.71190548151802,
            "unit": "iter/sec",
            "range": "stddev: 0.0010007626130182346",
            "extra": "mean: 4.701194311321175 msec\nrounds: 106"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 191.68390531718194,
            "unit": "iter/sec",
            "range": "stddev: 0.00039116975143505206",
            "extra": "mean: 5.216922090278192 msec\nrounds: 144"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "stormsia",
            "username": "stormsia",
            "email": "sf_root@outlook.com"
          },
          "committer": {
            "name": "stormsia",
            "username": "stormsia",
            "email": "sf_root@outlook.com"
          },
          "id": "551b3412ccc9d1444beb2e8c7243660909060bb3",
          "message": "feat(ci): expand performance benchmarks and smart diff-mutation testing",
          "timestamp": "2026-11-01T15:00:32Z",
          "url": "https://github.com/stormsia/mailtmapi/commit/551b3412ccc9d1444beb2e8c7243660909060bb3"
        },
        "date": 1793545326105,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 56083.711465586915,
            "unit": "iter/sec",
            "range": "stddev: 0.000007789409597887454",
            "extra": "mean: 17.83048899346831 usec\nrounds: 636"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58878.93015009794,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032938922272511938",
            "extra": "mean: 16.98400425161829 usec\nrounds: 15994"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73260.90831689973,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024882078836631134",
            "extra": "mean: 13.649844411897924 usec\nrounds: 26583"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48960.6604715858,
            "unit": "iter/sec",
            "range": "stddev: 0.000003398964953290108",
            "extra": "mean: 20.424561073483634 usec\nrounds: 32641"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 464860.9091797281,
            "unit": "iter/sec",
            "range": "stddev: 7.324409778196814e-7",
            "extra": "mean: 2.1511810957917574 usec\nrounds: 31718"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4574.886720726121,
            "unit": "iter/sec",
            "range": "stddev: 0.00001499511055027819",
            "extra": "mean: 218.58464723718473 usec\nrounds: 2968"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96600.61552173582,
            "unit": "iter/sec",
            "range": "stddev: 0.000004784145619007563",
            "extra": "mean: 10.351900912836243 usec\nrounds: 47554"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 101959.71991554352,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015017059209195297",
            "extra": "mean: 9.807794694104023 usec\nrounds: 47758"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 181416.92865364053,
            "unit": "iter/sec",
            "range": "stddev: 0.000014618398796590099",
            "extra": "mean: 5.512164754531758 usec\nrounds: 25626"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1193820.4624203239,
            "unit": "iter/sec",
            "range": "stddev: 4.787835051259992e-7",
            "extra": "mean: 837.6468920398828 nsec\nrounds: 37051"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 261.1626743482683,
            "unit": "iter/sec",
            "range": "stddev: 0.0007365991430826784",
            "extra": "mean: 3.829031091427981 msec\nrounds: 175"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 178.4188032282128,
            "unit": "iter/sec",
            "range": "stddev: 0.0002815077399446985",
            "extra": "mean: 5.6047904251488285 msec\nrounds: 167"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 229.83054039085775,
            "unit": "iter/sec",
            "range": "stddev: 0.0008131423357170672",
            "extra": "mean: 4.351031844155113 msec\nrounds: 154"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 206.0362906340453,
            "unit": "iter/sec",
            "range": "stddev: 0.0007166504225190085",
            "extra": "mean: 4.853513897588878 msec\nrounds: 166"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 179.88913093883147,
            "unit": "iter/sec",
            "range": "stddev: 0.0010343228788818018",
            "extra": "mean: 5.558979549131484 msec\nrounds: 173"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "549c3366af05d56850d974b530b9ed0320d7f719",
          "message": "fix(mutmut): resolve alembic directory in mutation sandbox and harden quality gate",
          "timestamp": "2026-11-01T18:05:11+03:00",
          "tree_id": "b9955f3f7c63db729d89ca17cf350ddc033f92d6",
          "url": "https://github.com/stormsia/mailtmapi/commit/549c3366af05d56850d974b530b9ed0320d7f719"
        },
        "date": 1793545551924,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61097.479566420014,
            "unit": "iter/sec",
            "range": "stddev: 0.00000420434959560076",
            "extra": "mean: 16.367287277585397 usec\nrounds: 731"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58049.26387512949,
            "unit": "iter/sec",
            "range": "stddev: 0.000003414783675272619",
            "extra": "mean: 17.226747304687837 usec\nrounds: 15861"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74116.63451894849,
            "unit": "iter/sec",
            "range": "stddev: 0.000002286460608545871",
            "extra": "mean: 13.492247813064722 usec\nrounds: 26407"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49050.60423319315,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030760688815019582",
            "extra": "mean: 20.38710869382701 usec\nrounds: 35853"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 464078.17657482025,
            "unit": "iter/sec",
            "range": "stddev: 6.296390984992561e-7",
            "extra": "mean: 2.1548093628978835 usec\nrounds: 29884"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4617.050495641179,
            "unit": "iter/sec",
            "range": "stddev: 0.00003604154071168285",
            "extra": "mean: 216.58849106027117 usec\nrounds: 3132"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 95731.18574409773,
            "unit": "iter/sec",
            "range": "stddev: 0.000006184778294605189",
            "extra": "mean: 10.445916784872319 usec\nrounds: 49366"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102584.02419823052,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012748246537453816",
            "extra": "mean: 9.748106567428353 usec\nrounds: 48786"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 214110.70124610138,
            "unit": "iter/sec",
            "range": "stddev: 0.000001243598891699473",
            "extra": "mean: 4.6704811771672645 usec\nrounds: 25554"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1193829.7614045234,
            "unit": "iter/sec",
            "range": "stddev: 4.4618603796766825e-7",
            "extra": "mean: 837.6403674369069 nsec\nrounds: 38214"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 264.5860276340219,
            "unit": "iter/sec",
            "range": "stddev: 0.0006804019473785854",
            "extra": "mean: 3.7794890718235896 msec\nrounds: 181"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 175.87245338253354,
            "unit": "iter/sec",
            "range": "stddev: 0.0007047991457152955",
            "extra": "mean: 5.685938762819995 msec\nrounds: 156"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 249.10733550377566,
            "unit": "iter/sec",
            "range": "stddev: 0.0005616363729439992",
            "extra": "mean: 4.014333813083731 msec\nrounds: 107"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 217.06390976217546,
            "unit": "iter/sec",
            "range": "stddev: 0.00026111208613330576",
            "extra": "mean: 4.606938118343317 msec\nrounds: 169"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 191.9457555256124,
            "unit": "iter/sec",
            "range": "stddev: 0.0001994463664936239",
            "extra": "mean: 5.209805224719149 msec\nrounds: 178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "7cd3e589c42481d210cc567337bc85cf103c80f9",
          "message": "feat(ci): add ratchet protection and score thresholds to mutation profiles",
          "timestamp": "2026-11-01T18:25:30+03:00",
          "tree_id": "9a68e873895a676d168a5e3b78ad5ec68c721da9",
          "url": "https://github.com/stormsia/mailtmapi/commit/7cd3e589c42481d210cc567337bc85cf103c80f9"
        },
        "date": 1793546763729,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61953.78037711112,
            "unit": "iter/sec",
            "range": "stddev: 0.000003441434603029764",
            "extra": "mean: 16.14106506355262 usec\nrounds: 707"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58200.338982251975,
            "unit": "iter/sec",
            "range": "stddev: 0.00000433777469281514",
            "extra": "mean: 17.182030508532726 usec\nrounds: 15340"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71414.08434248032,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026618998129974483",
            "extra": "mean: 14.002840044889506 usec\nrounds: 25826"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47402.770831425216,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034057037104795777",
            "extra": "mean: 21.09581322906676 usec\nrounds: 33517"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 461915.2691170117,
            "unit": "iter/sec",
            "range": "stddev: 7.265621458862763e-7",
            "extra": "mean: 2.16489920740568 usec\nrounds: 31163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4730.526741586558,
            "unit": "iter/sec",
            "range": "stddev: 0.000014650408036503998",
            "extra": "mean: 211.39294937472707 usec\nrounds: 3279"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 93387.3469425684,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024228622311824505",
            "extra": "mean: 10.708088758694288 usec\nrounds: 50181"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 101954.31728931385,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014361631182356771",
            "extra": "mean: 9.80831441558594 usec\nrounds: 47962"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 213778.50160509936,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010356551702026517",
            "extra": "mean: 4.677738839461238 usec\nrounds: 27642"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1194902.8379959909,
            "unit": "iter/sec",
            "range": "stddev: 4.157224036389553e-7",
            "extra": "mean: 836.8881286424355 nsec\nrounds: 38732"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 267.420549084081,
            "unit": "iter/sec",
            "range": "stddev: 0.0007564233819133374",
            "extra": "mean: 3.7394284150003188 msec\nrounds: 200"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 180.51946416933902,
            "unit": "iter/sec",
            "range": "stddev: 0.0005991196345538915",
            "extra": "mean: 5.539568847057594 msec\nrounds: 170"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 250.3215266582704,
            "unit": "iter/sec",
            "range": "stddev: 0.00047111608843965495",
            "extra": "mean: 3.994862181250447 msec\nrounds: 160"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 209.41963937133593,
            "unit": "iter/sec",
            "range": "stddev: 0.0007807871345377238",
            "extra": "mean: 4.775101337209512 msec\nrounds: 172"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 188.24466701159992,
            "unit": "iter/sec",
            "range": "stddev: 0.00046942327692167397",
            "extra": "mean: 5.312235485207018 msec\nrounds: 169"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "2876360faba4520e4db0fce3700ea8e17b376722",
          "message": "feat(benchmarks): add macro load testing, memory profiling, and property tests",
          "timestamp": "2026-11-01T19:38:48+03:00",
          "tree_id": "b79849ecc2293acba52dc673fc35859a5331859a",
          "url": "https://github.com/stormsia/mailtmapi/commit/2876360faba4520e4db0fce3700ea8e17b376722"
        },
        "date": 1793551181498,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61276.187123359385,
            "unit": "iter/sec",
            "range": "stddev: 0.0000041221716393449925",
            "extra": "mean: 16.319553270944063 usec\nrounds: 535"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59297.595643128916,
            "unit": "iter/sec",
            "range": "stddev: 0.00000365401727610257",
            "extra": "mean: 16.86409017354272 usec\nrounds: 14461"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 70424.37165809661,
            "unit": "iter/sec",
            "range": "stddev: 0.000003582446318157687",
            "extra": "mean: 14.19962970851769 usec\nrounds: 13619"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48357.18874341526,
            "unit": "iter/sec",
            "range": "stddev: 0.000003232645836759895",
            "extra": "mean: 20.679448619439626 usec\nrounds: 30712"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 466881.28707591636,
            "unit": "iter/sec",
            "range": "stddev: 6.617234344249518e-7",
            "extra": "mean: 2.141872094002767 usec\nrounds: 23486"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4700.903251772076,
            "unit": "iter/sec",
            "range": "stddev: 0.000025129069025952156",
            "extra": "mean: 212.72507568051628 usec\nrounds: 3343"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96105.56796961695,
            "unit": "iter/sec",
            "range": "stddev: 0.000001462487998916453",
            "extra": "mean: 10.405224391537256 usec\nrounds: 40924"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 101193.40946276438,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016298432937991172",
            "extra": "mean: 9.882066483469606 usec\nrounds: 32023"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 213318.98246875944,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010788869840330783",
            "extra": "mean: 4.687815347827519 usec\nrounds: 22583"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1199113.572610422,
            "unit": "iter/sec",
            "range": "stddev: 4.221577573704483e-7",
            "extra": "mean: 833.9493629640436 nsec\nrounds: 34066"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 243.93886341213047,
            "unit": "iter/sec",
            "range": "stddev: 0.000841634189819651",
            "extra": "mean: 4.099387797468407 msec\nrounds: 158"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 162.39186273432375,
            "unit": "iter/sec",
            "range": "stddev: 0.0007010642851953659",
            "extra": "mean: 6.157944019867667 msec\nrounds: 151"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 218.63285643959034,
            "unit": "iter/sec",
            "range": "stddev: 0.0008033745846282923",
            "extra": "mean: 4.573877944444761 msec\nrounds: 144"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 193.21487057495094,
            "unit": "iter/sec",
            "range": "stddev: 0.0008943182493005308",
            "extra": "mean: 5.175585072848133 msec\nrounds: 151"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 184.15114587052935,
            "unit": "iter/sec",
            "range": "stddev: 0.00032804751701198936",
            "extra": "mean: 5.430321898203487 msec\nrounds: 167"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "stormsia",
            "username": "stormsia",
            "email": "sf_root@outlook.com"
          },
          "committer": {
            "name": "stormsia",
            "username": "stormsia",
            "email": "sf_root@outlook.com"
          },
          "id": "2876360faba4520e4db0fce3700ea8e17b376722",
          "message": "feat(benchmarks): add macro load testing, memory profiling, and property tests",
          "timestamp": "2026-11-01T16:38:48Z",
          "url": "https://github.com/stormsia/mailtmapi/commit/2876360faba4520e4db0fce3700ea8e17b376722"
        },
        "date": 1793551252915,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61799.99041322297,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035618170361660264",
            "extra": "mean: 16.181232283590063 usec\nrounds: 762"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59859.456113474494,
            "unit": "iter/sec",
            "range": "stddev: 0.000003762106735757584",
            "extra": "mean: 16.70579829700287 usec\nrounds: 16559"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73255.65142206236,
            "unit": "iter/sec",
            "range": "stddev: 0.00000243272412539115",
            "extra": "mean: 13.650823937644086 usec\nrounds: 26803"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47924.82294009557,
            "unit": "iter/sec",
            "range": "stddev: 0.000021260631374683966",
            "extra": "mean: 20.866013448812666 usec\nrounds: 35096"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 467463.17439828604,
            "unit": "iter/sec",
            "range": "stddev: 6.171244292844273e-7",
            "extra": "mean: 2.139205941274818 usec\nrounds: 33461"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4812.24771955458,
            "unit": "iter/sec",
            "range": "stddev: 0.000014009205894012544",
            "extra": "mean: 207.80310122783115 usec\nrounds: 3665"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 95321.10200110843,
            "unit": "iter/sec",
            "range": "stddev: 0.000002546726937100636",
            "extra": "mean: 10.490856473610341 usec\nrounds: 50590"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102362.03923911808,
            "unit": "iter/sec",
            "range": "stddev: 0.000001813268136363186",
            "extra": "mean: 9.769246562819998 usec\nrounds: 53605"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 211593.80448274533,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010852412037164822",
            "extra": "mean: 4.726036296027496 usec\nrounds: 26091"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1185100.632748918,
            "unit": "iter/sec",
            "range": "stddev: 4.011237085919391e-7",
            "extra": "mean: 843.8101983630158 nsec\nrounds: 40026"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 269.25544726525925,
            "unit": "iter/sec",
            "range": "stddev: 0.0004905784924963382",
            "extra": "mean: 3.7139452893402067 msec\nrounds: 197"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 181.27122535225485,
            "unit": "iter/sec",
            "range": "stddev: 0.0005288414066306598",
            "extra": "mean: 5.51659535625002 msec\nrounds: 160"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 250.18066612623338,
            "unit": "iter/sec",
            "range": "stddev: 0.0006072804636372156",
            "extra": "mean: 3.9971114294476737 msec\nrounds: 163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 215.06870855177908,
            "unit": "iter/sec",
            "range": "stddev: 0.0008423648941590699",
            "extra": "mean: 4.649676871794876 msec\nrounds: 156"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 193.0637580080637,
            "unit": "iter/sec",
            "range": "stddev: 0.0002777099730561822",
            "extra": "mean: 5.179636045198254 msec\nrounds: 177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "b55763b030071dc7dea377f13ad989a602433bcf",
          "message": "feat(mutation): expand targeted tests and ratchet quality gate thresholds",
          "timestamp": "2026-11-01T20:10:34+03:00",
          "tree_id": "7b00d7d9c629d74d331d38bae7b7f32b8f6c4639",
          "url": "https://github.com/stormsia/mailtmapi/commit/b55763b030071dc7dea377f13ad989a602433bcf"
        },
        "date": 1793553077867,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 63056.42793572868,
            "unit": "iter/sec",
            "range": "stddev: 0.000003363927609995587",
            "extra": "mean: 15.858811428697908 usec\nrounds: 700"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 60964.026044064856,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031881226991062466",
            "extra": "mean: 16.40311614717176 usec\nrounds: 16040"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73817.43297320696,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032833701609443765",
            "extra": "mean: 13.546935455788116 usec\nrounds: 28740"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49935.46137720196,
            "unit": "iter/sec",
            "range": "stddev: 0.000005384206353272458",
            "extra": "mean: 20.02584881405642 usec\nrounds: 33138"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 473857.14334426867,
            "unit": "iter/sec",
            "range": "stddev: 5.4154857549042e-7",
            "extra": "mean: 2.110340667110036 usec\nrounds: 29680"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4864.118824876751,
            "unit": "iter/sec",
            "range": "stddev: 0.000014986380184580912",
            "extra": "mean: 205.5870828824455 usec\nrounds: 3511"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97405.35116266887,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012848475296196305",
            "extra": "mean: 10.26637641632214 usec\nrounds: 47923"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 101792.96803992904,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027393503226951358",
            "extra": "mean: 9.823861306487721 usec\nrounds: 46491"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 213924.26385802333,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011330457106830908",
            "extra": "mean: 4.6745515537390245 usec\nrounds: 26710"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1250239.2887962381,
            "unit": "iter/sec",
            "range": "stddev: 4.7672017099348603e-7",
            "extra": "mean: 799.8468844814702 nsec\nrounds: 30637"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 279.9937877378387,
            "unit": "iter/sec",
            "range": "stddev: 0.0005647178529707251",
            "extra": "mean: 3.571507811224408 msec\nrounds: 196"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 187.81301483825868,
            "unit": "iter/sec",
            "range": "stddev: 0.0006258996654282877",
            "extra": "mean: 5.324444639053277 msec\nrounds: 169"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 265.3312340278778,
            "unit": "iter/sec",
            "range": "stddev: 0.0004490342040583792",
            "extra": "mean: 3.768874040268218 msec\nrounds: 149"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 226.01788349114855,
            "unit": "iter/sec",
            "range": "stddev: 0.0007438214884247869",
            "extra": "mean: 4.4244286538466 msec\nrounds: 130"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 192.8744244209472,
            "unit": "iter/sec",
            "range": "stddev: 0.0004064055652907265",
            "extra": "mean: 5.184720592179222 msec\nrounds: 179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "a55b0edbe22b76b3404c39df06e8aa4ff5bd088f",
          "message": "chore(mutation): ratchet quality gate to 90% score for auth_security and 65% for retention_retry",
          "timestamp": "2026-11-01T20:24:42+03:00",
          "tree_id": "c56f4cbbd8c0849ad793f2c3a178cce9d4db5478",
          "url": "https://github.com/stormsia/mailtmapi/commit/a55b0edbe22b76b3404c39df06e8aa4ff5bd088f"
        },
        "date": 1793553916673,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89229.04277109599,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018119382353676795",
            "extra": "mean: 11.207113389811356 usec\nrounds: 829"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85434.73604897647,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013799277783736617",
            "extra": "mean: 11.704840984429778 usec\nrounds: 20803"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 103315.03534535595,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015908645052100254",
            "extra": "mean: 9.67913330966063 usec\nrounds: 28175"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 69266.18307283502,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019904989999865517",
            "extra": "mean: 14.437059408174354 usec\nrounds: 49505"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 565650.3835939497,
            "unit": "iter/sec",
            "range": "stddev: 3.8964698434590456e-7",
            "extra": "mean: 1.7678764639852993 usec\nrounds: 31165"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6082.985036555156,
            "unit": "iter/sec",
            "range": "stddev: 0.000007424886818133337",
            "extra": "mean: 164.39297384270867 usec\nrounds: 3823"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 124902.91217259598,
            "unit": "iter/sec",
            "range": "stddev: 9.049913756618228e-7",
            "extra": "mean: 8.006218450840914 usec\nrounds: 54328"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 132118.16388141343,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010168745690269493",
            "extra": "mean: 7.568981967517953 usec\nrounds: 54180"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 274439.40149463975,
            "unit": "iter/sec",
            "range": "stddev: 6.699440118364224e-7",
            "extra": "mean: 3.643791651467844 usec\nrounds: 24699"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1632164.8300491248,
            "unit": "iter/sec",
            "range": "stddev: 2.997072263703023e-7",
            "extra": "mean: 612.6832177666163 nsec\nrounds: 32868"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 397.7813843448527,
            "unit": "iter/sec",
            "range": "stddev: 0.0005351108785720215",
            "extra": "mean: 2.5139436870506233 msec\nrounds: 278"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 265.7120294525158,
            "unit": "iter/sec",
            "range": "stddev: 0.00042142029221124114",
            "extra": "mean: 3.7634728170208995 msec\nrounds: 235"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 371.35828637513293,
            "unit": "iter/sec",
            "range": "stddev: 0.0002448441321238958",
            "extra": "mean: 2.6928172513965007 msec\nrounds: 179"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 316.08354721374934,
            "unit": "iter/sec",
            "range": "stddev: 0.0005155083943983361",
            "extra": "mean: 3.1637205062234917 msec\nrounds: 241"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 258.5205193013044,
            "unit": "iter/sec",
            "range": "stddev: 0.00022922880787448635",
            "extra": "mean: 3.868164905063126 msec\nrounds: 158"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "5d7c109c8bd35cea9f4cf2beeec7367023e87972",
          "message": "feat(client): modernize mailtmapi-client packaging, documentation, and facades\n\n- Implement SyncMailTMAPI synchronous facade and client-side retry policy with HTTP 429 Retry-After support.\n- Enhance ExtractedConfirmation with Mapping dual access (attribute and dict indexing).\n- Cover all 16 MailTMAPI flat facade shortcut methods and format FastAPI 422 validation errors into readable strings.\n- Create PEP 561 py.typed marker and package metadata in client/pyproject.toml and client/MANIFEST.in.\n- Add comprehensive client documentation in client/README.md and integration cookbook in docs/CLIENT_GUIDE.md.\n- Update root README.md with Python Client SDK section and demarcation between attribute access and dict indexing.\n- Elevate test coverage on mailtmapi.standalone_client to >98% and verify strict twine validation on packages.",
          "timestamp": "2026-11-02T01:41:47+03:00",
          "tree_id": "2944dee2374a13517633b6c71a16f4aae2897d9f",
          "url": "https://github.com/stormsia/mailtmapi/commit/5d7c109c8bd35cea9f4cf2beeec7367023e87972"
        },
        "date": 1793574283821,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 78186.85235991064,
            "unit": "iter/sec",
            "range": "stddev: 0.000003431649271678068",
            "extra": "mean: 12.789874126109954 usec\nrounds: 715"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 80682.34331817846,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026727668254652175",
            "extra": "mean: 12.394285526095906 usec\nrounds: 10633"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 97655.64954995898,
            "unit": "iter/sec",
            "range": "stddev: 0.000002046456849559688",
            "extra": "mean: 10.240062962137351 usec\nrounds: 29621"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 64075.61000691924,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023344830278109733",
            "extra": "mean: 15.606562308060967 usec\nrounds: 26706"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 557624.7427317993,
            "unit": "iter/sec",
            "range": "stddev: 4.237515279915511e-7",
            "extra": "mean: 1.7933207108081466 usec\nrounds: 29154"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5433.94728477972,
            "unit": "iter/sec",
            "range": "stddev: 0.000027531520792677522",
            "extra": "mean: 184.02828507390237 usec\nrounds: 3571"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 104183.83993819436,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014535824304782208",
            "extra": "mean: 9.598417572180448 usec\nrounds: 47302"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 118016.10879937955,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012589921855809156",
            "extra": "mean: 8.473419520210934 usec\nrounds: 42346"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 249127.32407689627,
            "unit": "iter/sec",
            "range": "stddev: 6.501564378243872e-7",
            "extra": "mean: 4.01401172555178 usec\nrounds: 24050"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1568987.7112393212,
            "unit": "iter/sec",
            "range": "stddev: 3.5200566257754235e-7",
            "extra": "mean: 637.3536215972744 nsec\nrounds: 31381"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 359.2730167757803,
            "unit": "iter/sec",
            "range": "stddev: 0.0003165565069548966",
            "extra": "mean: 2.783398566845594 msec\nrounds: 187"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 239.02607676401078,
            "unit": "iter/sec",
            "range": "stddev: 0.00038505810935495193",
            "extra": "mean: 4.183643950225961 msec\nrounds: 221"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 309.91554759399713,
            "unit": "iter/sec",
            "range": "stddev: 0.0006603788795783398",
            "extra": "mean: 3.226685488235148 msec\nrounds: 170"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 269.9766492035799,
            "unit": "iter/sec",
            "range": "stddev: 0.0005333153730393242",
            "extra": "mean: 3.7040240441162573 msec\nrounds: 204"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 220.71975294671157,
            "unit": "iter/sec",
            "range": "stddev: 0.0003658593108096105",
            "extra": "mean: 4.53063210994727 msec\nrounds: 191"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "29c5b2752dab080e287e812ebfed2c0922ca7c8f",
          "message": "Rename project MailTMAPI--->Maily",
          "timestamp": "2026-11-02T04:24:37+03:00",
          "tree_id": "abc0b5a5df1435f5961aa2fdd88f7594910af4db",
          "url": "https://github.com/stormsia/maily/commit/29c5b2752dab080e287e812ebfed2c0922ca7c8f"
        },
        "date": 1793582739283,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62765.873351596405,
            "unit": "iter/sec",
            "range": "stddev: 0.000005246571662559275",
            "extra": "mean: 15.932224736176089 usec\nrounds: 663"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 61648.17886917496,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035369011114559175",
            "extra": "mean: 16.221079330212227 usec\nrounds: 16841"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 75742.21996048836,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023517434898872293",
            "extra": "mean: 13.202676136528071 usec\nrounds: 29849"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48702.49523004011,
            "unit": "iter/sec",
            "range": "stddev: 0.000004601050188580104",
            "extra": "mean: 20.532828867938406 usec\nrounds: 35458"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 463889.8766744398,
            "unit": "iter/sec",
            "range": "stddev: 0.000004365890584089143",
            "extra": "mean: 2.155684032531292 usec\nrounds: 34301"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4887.961271207099,
            "unit": "iter/sec",
            "range": "stddev: 0.000014088481090115854",
            "extra": "mean: 204.58427236127557 usec\nrounds: 3477"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97615.65116748543,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012830532288249006",
            "extra": "mean: 10.244258866687636 usec\nrounds: 51795"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103091.76730609406,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013903319380090256",
            "extra": "mean: 9.700095615112101 usec\nrounds: 54186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 213922.19299953137,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012339668201315045",
            "extra": "mean: 4.674596805401068 usec\nrounds: 26357"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1237786.1807167812,
            "unit": "iter/sec",
            "range": "stddev: 4.1645190715645417e-7",
            "extra": "mean: 807.8939768263666 nsec\nrounds: 39265"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 276.24874215261246,
            "unit": "iter/sec",
            "range": "stddev: 0.0004929557197517547",
            "extra": "mean: 3.6199259848486625 msec\nrounds: 198"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 174.95516198742118,
            "unit": "iter/sec",
            "range": "stddev: 0.0014760261939062342",
            "extra": "mean: 5.71575018787898 msec\nrounds: 165"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 201.22013016704489,
            "unit": "iter/sec",
            "range": "stddev: 0.0016524348752427556",
            "extra": "mean: 4.969681707142521 msec\nrounds: 140"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 224.09766548610125,
            "unit": "iter/sec",
            "range": "stddev: 0.00043727986815435396",
            "extra": "mean: 4.462340104395335 msec\nrounds: 182"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 192.65106433118862,
            "unit": "iter/sec",
            "range": "stddev: 0.0003879728826015872",
            "extra": "mean: 5.190731769230657 msec\nrounds: 182"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "4c4647161bb90f599172150c5a74644a2419a2f2",
          "message": "Refactor test cases for improved readability and consistency\n\n- Consolidated multi-line key creation calls into single lines for brevity.\n- Streamlined assertions and response handling in various test cases.\n- Enhanced clarity by removing unnecessary line breaks and aligning code style.\n- Ensured consistent formatting across multiple test files, including test_keys_service.py, test_mailbox_ownership.py, test_mailtm.py, and others.",
          "timestamp": "2026-11-02T04:31:49+03:00",
          "tree_id": "9f6f0fc8a275b15c75dfe819bdd8c72414902d9d",
          "url": "https://github.com/stormsia/maily/commit/4c4647161bb90f599172150c5a74644a2419a2f2"
        },
        "date": 1793583165286,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 90720.61610483685,
            "unit": "iter/sec",
            "range": "stddev: 0.000002281850707637671",
            "extra": "mean: 11.022852830324684 usec\nrounds: 795"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 86271.78541580451,
            "unit": "iter/sec",
            "range": "stddev: 0.000001935607117083515",
            "extra": "mean: 11.591275121759628 usec\nrounds: 14579"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 102813.00246791415,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015127696048699607",
            "extra": "mean: 9.726396233901248 usec\nrounds: 27721"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 68313.50318561916,
            "unit": "iter/sec",
            "range": "stddev: 0.000006301660064744786",
            "extra": "mean: 14.638394363744359 usec\nrounds: 34562"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 554846.1070974289,
            "unit": "iter/sec",
            "range": "stddev: 4.6181772580446387e-7",
            "extra": "mean: 1.802301552102994 usec\nrounds: 27060"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6111.971147316104,
            "unit": "iter/sec",
            "range": "stddev: 0.000007533841988354562",
            "extra": "mean: 163.61333780823247 usec\nrounds: 3650"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 119727.31542463123,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036279250231314534",
            "extra": "mean: 8.352312890783086 usec\nrounds: 51021"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 136307.66101477153,
            "unit": "iter/sec",
            "range": "stddev: 9.752258761703765e-7",
            "extra": "mean: 7.33634479936994 usec\nrounds: 51311"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 270317.0019440626,
            "unit": "iter/sec",
            "range": "stddev: 7.087413635429599e-7",
            "extra": "mean: 3.69936035398518 usec\nrounds: 19664"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1690816.838481883,
            "unit": "iter/sec",
            "range": "stddev: 3.339392141078424e-7",
            "extra": "mean: 591.4301166398723 nsec\nrounds: 34207"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 387.33655647772605,
            "unit": "iter/sec",
            "range": "stddev: 0.0005584751974374508",
            "extra": "mean: 2.5817341102362628 msec\nrounds: 254"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 257.1329782902125,
            "unit": "iter/sec",
            "range": "stddev: 0.0003461506429366961",
            "extra": "mean: 3.8890382970299218 msec\nrounds: 202"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 360.72718125191653,
            "unit": "iter/sec",
            "range": "stddev: 0.0002973282509771049",
            "extra": "mean: 2.77217812234017 msec\nrounds: 188"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 309.51640544596927,
            "unit": "iter/sec",
            "range": "stddev: 0.0004482945679166945",
            "extra": "mean: 3.2308465154185986 msec\nrounds: 227"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 254.84920151397318,
            "unit": "iter/sec",
            "range": "stddev: 0.00045785867381796297",
            "extra": "mean: 3.9238890844442014 msec\nrounds: 225"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "b5efb86521a8ac127ee59900278ed3ec80a18038",
          "message": "Env MAILTM_--->MAILY_",
          "timestamp": "2026-11-02T04:34:15+03:00",
          "tree_id": "a2a209f79c9f6a493a66a5c2c24bf2449302a37d",
          "url": "https://github.com/stormsia/maily/commit/b5efb86521a8ac127ee59900278ed3ec80a18038"
        },
        "date": 1793583310969,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 125677.79891048578,
            "unit": "iter/sec",
            "range": "stddev: 0.000002369481894651805",
            "extra": "mean: 7.956854819778088 usec\nrounds: 861"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 122225.88045645058,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013209705757208657",
            "extra": "mean: 8.181573299087853 usec\nrounds: 23752"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 144470.97481537255,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015266229652709143",
            "extra": "mean: 6.921805582595088 usec\nrounds: 29807"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 94738.63481017148,
            "unit": "iter/sec",
            "range": "stddev: 0.000001663868006514039",
            "extra": "mean: 10.555355816596972 usec\nrounds: 47502"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 805370.7130797498,
            "unit": "iter/sec",
            "range": "stddev: 2.6856408281822875e-7",
            "extra": "mean: 1.24166422215179 usec\nrounds: 29454"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8790.952048179102,
            "unit": "iter/sec",
            "range": "stddev: 0.00000598425373806843",
            "extra": "mean: 113.75332211112826 usec\nrounds: 4604"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 146526.99258388754,
            "unit": "iter/sec",
            "range": "stddev: 8.091370821522434e-7",
            "extra": "mean: 6.82468112097158 usec\nrounds: 64087"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 189050.10860678274,
            "unit": "iter/sec",
            "range": "stddev: 6.964330620214718e-7",
            "extra": "mean: 5.289602885550111 usec\nrounds: 65777"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 370736.6649739529,
            "unit": "iter/sec",
            "range": "stddev: 4.497737524080121e-7",
            "extra": "mean: 2.697332350632915 usec\nrounds: 25100"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2078699.0350544418,
            "unit": "iter/sec",
            "range": "stddev: 2.3665961524509407e-7",
            "extra": "mean: 481.0701227721548 nsec\nrounds: 30304"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 561.6063645565368,
            "unit": "iter/sec",
            "range": "stddev: 0.00030691577592791653",
            "extra": "mean: 1.780606601190557 msec\nrounds: 336"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 377.04622311994757,
            "unit": "iter/sec",
            "range": "stddev: 0.00025101373322566206",
            "extra": "mean: 2.652194714285404 msec\nrounds: 266"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 517.2836048872396,
            "unit": "iter/sec",
            "range": "stddev: 0.0002027804378271071",
            "extra": "mean: 1.933175516393924 msec\nrounds: 244"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 435.3440160213998,
            "unit": "iter/sec",
            "range": "stddev: 0.0003081376983638894",
            "extra": "mean: 2.2970339850745622 msec\nrounds: 268"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 355.45745009198805,
            "unit": "iter/sec",
            "range": "stddev: 0.00024859181219978143",
            "extra": "mean: 2.8132762437282217 msec\nrounds: 279"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "fd9b0fc9af22a85111e4d63594821ed037fc7c65",
          "message": "mailtm-->maily",
          "timestamp": "2026-11-02T04:58:41+03:00",
          "tree_id": "1b55c1b2adcb0d149adadd638fd04b94c8ebdaf8",
          "url": "https://github.com/stormsia/maily/commit/fd9b0fc9af22a85111e4d63594821ed037fc7c65"
        },
        "date": 1793584778070,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61947.455113377844,
            "unit": "iter/sec",
            "range": "stddev: 0.000004631518806447021",
            "extra": "mean: 16.142713177963063 usec\nrounds: 516"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57247.44628480898,
            "unit": "iter/sec",
            "range": "stddev: 0.000005095039192331931",
            "extra": "mean: 17.46802809377642 usec\nrounds: 14416"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71986.00512299479,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024764532320959096",
            "extra": "mean: 13.891589042778621 usec\nrounds: 24404"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47999.878779821745,
            "unit": "iter/sec",
            "range": "stddev: 0.00000318796115531373",
            "extra": "mean: 20.833385946390795 usec\nrounds: 30284"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 456014.82359434094,
            "unit": "iter/sec",
            "range": "stddev: 8.293197032980738e-7",
            "extra": "mean: 2.1929111692421084 usec\nrounds: 28650"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4664.929919050351,
            "unit": "iter/sec",
            "range": "stddev: 0.00005633892993535502",
            "extra": "mean: 214.36549259105954 usec\nrounds: 2767"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97487.19898050121,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014374283363924055",
            "extra": "mean: 10.257757023052983 usec\nrounds: 46169"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102405.8963543108,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014093204037364585",
            "extra": "mean: 9.765062712210757 usec\nrounds: 46817"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 207960.3135011089,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011350621604005234",
            "extra": "mean: 4.808609792726956 usec\nrounds: 22588"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1185071.0733584927,
            "unit": "iter/sec",
            "range": "stddev: 4.47348129862494e-7",
            "extra": "mean: 843.8312456366004 nsec\nrounds: 32651"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 239.63358072941244,
            "unit": "iter/sec",
            "range": "stddev: 0.0007145152303760221",
            "extra": "mean: 4.173037839505358 msec\nrounds: 162"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 158.5936894896779,
            "unit": "iter/sec",
            "range": "stddev: 0.0008079760134845179",
            "extra": "mean: 6.3054211250005965 msec\nrounds: 152"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 228.97279747808955,
            "unit": "iter/sec",
            "range": "stddev: 0.0006118330858651868",
            "extra": "mean: 4.367331014924121 msec\nrounds: 134"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 195.94412040767273,
            "unit": "iter/sec",
            "range": "stddev: 0.0006808440022786943",
            "extra": "mean: 5.103495822785822 msec\nrounds: 158"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 181.15452237338746,
            "unit": "iter/sec",
            "range": "stddev: 0.0004972488479380696",
            "extra": "mean: 5.52014924550901 msec\nrounds: 167"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "40b409fdb94a4aa7f57a42ea7db035d5e74c2a13",
          "message": "Fix formatting by removing unnecessary line breaks in JSON and Python files",
          "timestamp": "2026-11-02T05:15:25+03:00",
          "tree_id": "fc5aecc97c066200e519f5eab70ad08f071615be",
          "url": "https://github.com/stormsia/maily/commit/40b409fdb94a4aa7f57a42ea7db035d5e74c2a13"
        },
        "date": 1793585793508,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61464.037210955255,
            "unit": "iter/sec",
            "range": "stddev: 0.000003576223164425068",
            "extra": "mean: 16.26967647061364 usec\nrounds: 680"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57949.38576479484,
            "unit": "iter/sec",
            "range": "stddev: 0.0000049055132904025994",
            "extra": "mean: 17.256438300464534 usec\nrounds: 14757"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73697.29397643519,
            "unit": "iter/sec",
            "range": "stddev: 0.000002456048053806248",
            "extra": "mean: 13.56901924132725 usec\nrounds: 21880"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49513.7588571065,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033613796428865332",
            "extra": "mean: 20.1964064753382 usec\nrounds: 29126"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 459170.30252808746,
            "unit": "iter/sec",
            "range": "stddev: 7.76903001233699e-7",
            "extra": "mean: 2.177841194202297 usec\nrounds: 23513"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4528.093973014562,
            "unit": "iter/sec",
            "range": "stddev: 0.00008651805119773144",
            "extra": "mean: 220.84347320518475 usec\nrounds: 2967"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97776.0712131821,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014771346326142059",
            "extra": "mean: 10.227451232108624 usec\nrounds: 47439"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102217.95063310684,
            "unit": "iter/sec",
            "range": "stddev: 0.000001529042874068496",
            "extra": "mean: 9.783017501390948 usec\nrounds: 41711"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 216778.20154739797,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012888600760288773",
            "extra": "mean: 4.613009946857377 usec\nrounds: 23525"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1190496.7647595562,
            "unit": "iter/sec",
            "range": "stddev: 5.409287728345701e-7",
            "extra": "mean: 839.9854830365452 nsec\nrounds: 36509"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 195.41316730853447,
            "unit": "iter/sec",
            "range": "stddev: 0.0005804724258234413",
            "extra": "mean: 5.117362426356446 msec\nrounds: 129"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 127.24624365047436,
            "unit": "iter/sec",
            "range": "stddev: 0.0010948664134579516",
            "extra": "mean: 7.858778155737505 msec\nrounds: 122"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 173.08215074676934,
            "unit": "iter/sec",
            "range": "stddev: 0.0006297036952491744",
            "extra": "mean: 5.777603269230611 msec\nrounds: 104"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 149.7763528301352,
            "unit": "iter/sec",
            "range": "stddev: 0.0012875519596036243",
            "extra": "mean: 6.676621383177376 msec\nrounds: 107"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 183.23899073309505,
            "unit": "iter/sec",
            "range": "stddev: 0.0005501133548203164",
            "extra": "mean: 5.457353786981914 msec\nrounds: 169"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "27287cd86b8a12a840997aee04663901641cfa4a",
          "message": "feat(publish): configure maily-server and maily-client OIDC trusted publishing",
          "timestamp": "2026-11-02T06:09:23+03:00",
          "tree_id": "471a96bce6353da9d3dac2abe0a4a65f36e0b0e4",
          "url": "https://github.com/stormsia/maily/commit/27287cd86b8a12a840997aee04663901641cfa4a"
        },
        "date": 1793589013687,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 66656.11200796076,
            "unit": "iter/sec",
            "range": "stddev: 0.000005225846773271884",
            "extra": "mean: 15.00237517424613 usec\nrounds: 717"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 66924.10361803707,
            "unit": "iter/sec",
            "range": "stddev: 0.000002031174399701379",
            "extra": "mean: 14.942299499555562 usec\nrounds: 13389"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 80227.05366151006,
            "unit": "iter/sec",
            "range": "stddev: 0.000002896706047166571",
            "extra": "mean: 12.464623270588367 usec\nrounds: 16046"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 54790.02798711701,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026941427686437403",
            "extra": "mean: 18.251496426231682 usec\nrounds: 36656"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 441611.8296707857,
            "unit": "iter/sec",
            "range": "stddev: 5.341772910030994e-7",
            "extra": "mean: 2.2644320935548383 usec\nrounds: 28392"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4769.776479888947,
            "unit": "iter/sec",
            "range": "stddev: 0.00002762359463908539",
            "extra": "mean: 209.6534301379428 usec\nrounds: 3192"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96581.04756076993,
            "unit": "iter/sec",
            "range": "stddev: 0.000001980911054196663",
            "extra": "mean: 10.353998276636917 usec\nrounds: 46421"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 105783.85463159226,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013026359620585815",
            "extra": "mean: 9.45323843116368 usec\nrounds: 47347"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 211126.20422967817,
            "unit": "iter/sec",
            "range": "stddev: 8.272265320325112e-7",
            "extra": "mean: 4.736503475012171 usec\nrounds: 21151"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1290643.2520372812,
            "unit": "iter/sec",
            "range": "stddev: 4.0784650080418065e-7",
            "extra": "mean: 774.8074445990396 nsec\nrounds: 29498"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 291.66401018369174,
            "unit": "iter/sec",
            "range": "stddev: 0.0005345203915412125",
            "extra": "mean: 3.428602656084287 msec\nrounds: 189"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 196.2508956247735,
            "unit": "iter/sec",
            "range": "stddev: 0.0006435138336701034",
            "extra": "mean: 5.095518146892809 msec\nrounds: 177"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 272.2056912246973,
            "unit": "iter/sec",
            "range": "stddev: 0.0004579496004243678",
            "extra": "mean: 3.6736924768208876 msec\nrounds: 151"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 207.71738613908835,
            "unit": "iter/sec",
            "range": "stddev: 0.001124519438538159",
            "extra": "mean: 4.814233505376369 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 197.34517024282204,
            "unit": "iter/sec",
            "range": "stddev: 0.0004268297732629431",
            "extra": "mean: 5.0672636111112155 msec\nrounds: 162"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "0567e3bdc5c8789e2d395617e5bce584461b59c7",
          "message": "docs: emphasize PyPI as preferred installation while keeping git and single-file options",
          "timestamp": "2026-11-02T06:16:54+03:00",
          "tree_id": "242b06a0fde86b3e93d3fd2bf309eef1f8cd4e75",
          "url": "https://github.com/stormsia/maily/commit/0567e3bdc5c8789e2d395617e5bce584461b59c7"
        },
        "date": 1793589455898,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60412.79719083465,
            "unit": "iter/sec",
            "range": "stddev: 0.000004294820548758669",
            "extra": "mean: 16.552784285772354 usec\nrounds: 700"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57584.713924200565,
            "unit": "iter/sec",
            "range": "stddev: 0.000004934399035143509",
            "extra": "mean: 17.36571968241974 usec\nrounds: 15618"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73674.4979642304,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026052144176052505",
            "extra": "mean: 13.573217702623623 usec\nrounds: 26674"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49246.0690014045,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032976225043466913",
            "extra": "mean: 20.30618931170892 usec\nrounds: 35085"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 462796.6204375988,
            "unit": "iter/sec",
            "range": "stddev: 6.500022852885229e-7",
            "extra": "mean: 2.1607763666347584 usec\nrounds: 31574"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4763.11333648604,
            "unit": "iter/sec",
            "range": "stddev: 0.000011588769920340445",
            "extra": "mean: 209.94671538463632 usec\nrounds: 3380"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96265.33844018527,
            "unit": "iter/sec",
            "range": "stddev: 0.000001877160635942493",
            "extra": "mean: 10.387954960770774 usec\nrounds: 46404"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 97723.57609035721,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025449621246244653",
            "extra": "mean: 10.23294521145419 usec\nrounds: 45849"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 206325.32949790236,
            "unit": "iter/sec",
            "range": "stddev: 0.000001119606575717888",
            "extra": "mean: 4.846714663844347 usec\nrounds: 25314"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1206512.6739794584,
            "unit": "iter/sec",
            "range": "stddev: 3.753195649735222e-7",
            "extra": "mean: 828.8350562466 nsec\nrounds: 37146"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 260.259012425986,
            "unit": "iter/sec",
            "range": "stddev: 0.0005495434730477707",
            "extra": "mean: 3.842326114583202 msec\nrounds: 192"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 172.00899669446298,
            "unit": "iter/sec",
            "range": "stddev: 0.0007885310277813923",
            "extra": "mean: 5.81364939751544 msec\nrounds: 161"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 239.98876452600376,
            "unit": "iter/sec",
            "range": "stddev: 0.0005646220288567542",
            "extra": "mean: 4.1668617361111755 msec\nrounds: 144"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 207.97335418487032,
            "unit": "iter/sec",
            "range": "stddev: 0.000768389082361874",
            "extra": "mean: 4.80830827544901 msec\nrounds: 167"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 186.5851575555046,
            "unit": "iter/sec",
            "range": "stddev: 0.0005428464377896272",
            "extra": "mean: 5.359483107344827 msec\nrounds: 177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "48aa41ae268e05adca7cb925d6cd2dd04b58bdf6",
          "message": "fix(ci): whitelist pypi-publish-client in zizmor and add LICENSE file",
          "timestamp": "2026-11-02T06:20:27+03:00",
          "tree_id": "67a30ddf553bf3a31ac504804d3723b75dff0e11",
          "url": "https://github.com/stormsia/maily/commit/48aa41ae268e05adca7cb925d6cd2dd04b58bdf6"
        },
        "date": 1793589661723,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 114470.49812799577,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016746654111382106",
            "extra": "mean: 8.735875324678371 usec\nrounds: 770"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 114482.46078007152,
            "unit": "iter/sec",
            "range": "stddev: 0.00000234401058685293",
            "extra": "mean: 8.734962484087996 usec\nrounds: 21191"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 138579.04985046788,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012435716260532833",
            "extra": "mean: 7.216097967759473 usec\nrounds: 23324"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 91684.45805725934,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016236057582568822",
            "extra": "mean: 10.906973997441026 usec\nrounds: 33689"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 831272.8265587146,
            "unit": "iter/sec",
            "range": "stddev: 2.4491874649108075e-7",
            "extra": "mean: 1.2029744844899821 usec\nrounds: 29825"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7771.040574585701,
            "unit": "iter/sec",
            "range": "stddev: 0.0000460381166757911",
            "extra": "mean: 128.68289521874144 usec\nrounds: 4915"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 136781.01852466087,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018536576533862184",
            "extra": "mean: 7.310955941008039 usec\nrounds: 54654"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 176922.3941530227,
            "unit": "iter/sec",
            "range": "stddev: 0.00000467351493493268",
            "extra": "mean: 5.6521957256303335 usec\nrounds: 59190"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 356605.4616570023,
            "unit": "iter/sec",
            "range": "stddev: 9.540908586966676e-7",
            "extra": "mean: 2.8042195297665993 usec\nrounds: 23605"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2162473.753657412,
            "unit": "iter/sec",
            "range": "stddev: 3.273331656023464e-7",
            "extra": "mean: 462.4333582355351 nsec\nrounds: 29456"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 523.8647353915707,
            "unit": "iter/sec",
            "range": "stddev: 0.0005000507897098074",
            "extra": "mean: 1.9088897046153235 msec\nrounds: 325"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 351.0846045601686,
            "unit": "iter/sec",
            "range": "stddev: 0.0004755093940190165",
            "extra": "mean: 2.848316294736931 msec\nrounds: 285"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 482.5328509954197,
            "unit": "iter/sec",
            "range": "stddev: 0.00020682925570663242",
            "extra": "mean: 2.072397760975433 msec\nrounds: 205"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 400.52772834383717,
            "unit": "iter/sec",
            "range": "stddev: 0.00033616866417865394",
            "extra": "mean: 2.496706043636359 msec\nrounds: 275"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 326.4189761326267,
            "unit": "iter/sec",
            "range": "stddev: 0.00022881644463642676",
            "extra": "mean: 3.0635473827161683 msec\nrounds: 243"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "7efdf0eb53a85af993ed9cef78046740d2c1d0b8",
          "message": "fix(docker): support workflow_dispatch, add release wheels, and modernize paths/user to maily",
          "timestamp": "2026-11-02T06:27:41+03:00",
          "tree_id": "6db293b4b73db326e2f797deba490f9e6a75c5e2",
          "url": "https://github.com/stormsia/maily/commit/7efdf0eb53a85af993ed9cef78046740d2c1d0b8"
        },
        "date": 1793590100334,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61720.67738190628,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036353535406689917",
            "extra": "mean: 16.202025681156165 usec\nrounds: 662"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58926.62088792262,
            "unit": "iter/sec",
            "range": "stddev: 0.000003806542790525605",
            "extra": "mean: 16.970258686680545 usec\nrounds: 15138"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73811.17632203746,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024826849644220033",
            "extra": "mean: 13.548083770363037 usec\nrounds: 27265"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49015.0542965636,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034173748677304762",
            "extra": "mean: 20.40189517998982 usec\nrounds: 32780"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 459642.24351212406,
            "unit": "iter/sec",
            "range": "stddev: 7.220648974392249e-7",
            "extra": "mean: 2.175605080070546 usec\nrounds: 33779"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4655.68651213057,
            "unit": "iter/sec",
            "range": "stddev: 0.000014566294359915472",
            "extra": "mean: 214.7910941586083 usec\nrounds: 3441"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 95955.73993400486,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015223881301803915",
            "extra": "mean: 10.421471406377215 usec\nrounds: 49609"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 96611.36932668112,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036504899424331453",
            "extra": "mean: 10.350748643450087 usec\nrounds: 46993"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 206840.24175208827,
            "unit": "iter/sec",
            "range": "stddev: 0.000001098830508064199",
            "extra": "mean: 4.834649154967466 usec\nrounds: 14257"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1205324.2884501733,
            "unit": "iter/sec",
            "range": "stddev: 3.806122088054988e-7",
            "extra": "mean: 829.6522434521062 nsec\nrounds: 18096"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 239.1835305072812,
            "unit": "iter/sec",
            "range": "stddev: 0.0009442260511436545",
            "extra": "mean: 4.180889870966923 msec\nrounds: 155"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 169.1272915270691,
            "unit": "iter/sec",
            "range": "stddev: 0.0005000600839610907",
            "extra": "mean: 5.912706287500313 msec\nrounds: 160"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 220.07444904904966,
            "unit": "iter/sec",
            "range": "stddev: 0.000564584308185339",
            "extra": "mean: 4.543916862321089 msec\nrounds: 138"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 180.22736849508107,
            "unit": "iter/sec",
            "range": "stddev: 0.0012984621736273588",
            "extra": "mean: 5.548546862499926 msec\nrounds: 160"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 177.45364316425648,
            "unit": "iter/sec",
            "range": "stddev: 0.0006780080630769438",
            "extra": "mean: 5.635274554912178 msec\nrounds: 173"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "b218fe7d254349bb5452aa1a4e7b8414b82a4b87",
          "message": "fix(ci): fix release-please env secret expression in if condition",
          "timestamp": "2026-11-02T07:15:29+03:00",
          "tree_id": "93382c9a0c969d4109747b8485c1a15a88a2a9ef",
          "url": "https://github.com/stormsia/maily/commit/b218fe7d254349bb5452aa1a4e7b8414b82a4b87"
        },
        "date": 1793592962252,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61045.49429869881,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035438109455013195",
            "extra": "mean: 16.381225371146108 usec\nrounds: 741"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 56831.9821602783,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037846850405351252",
            "extra": "mean: 17.595726244067766 usec\nrounds: 16438"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74407.10545032388,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021690063817345153",
            "extra": "mean: 13.439576690261468 usec\nrounds: 27422"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49780.493117416525,
            "unit": "iter/sec",
            "range": "stddev: 0.000002825963843583562",
            "extra": "mean: 20.088189918916925 usec\nrounds: 34778"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 476128.0196091567,
            "unit": "iter/sec",
            "range": "stddev: 5.44213640504192e-7",
            "extra": "mean: 2.100275469653894 usec\nrounds: 33216"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4771.380107646041,
            "unit": "iter/sec",
            "range": "stddev: 0.000010032551019383704",
            "extra": "mean: 209.58296707435235 usec\nrounds: 3189"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 95824.93187103068,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011864211200769402",
            "extra": "mean: 10.435697479502357 usec\nrounds: 49633"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102933.07186970409,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012307101357130113",
            "extra": "mean: 9.715050584187669 usec\nrounds: 50925"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 215662.02061728272,
            "unit": "iter/sec",
            "range": "stddev: 9.231900564575369e-7",
            "extra": "mean: 4.636885053463429 usec\nrounds: 25899"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1226368.446875453,
            "unit": "iter/sec",
            "range": "stddev: 4.182397419780235e-7",
            "extra": "mean: 815.4156302274447 nsec\nrounds: 38272"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 297.6449296394103,
            "unit": "iter/sec",
            "range": "stddev: 0.0005831290868951976",
            "extra": "mean: 3.3597078277512606 msec\nrounds: 209"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 196.25293408116613,
            "unit": "iter/sec",
            "range": "stddev: 0.0007549015936087689",
            "extra": "mean: 5.0954652203386726 msec\nrounds: 177"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 265.8304001640999,
            "unit": "iter/sec",
            "range": "stddev: 0.0005619127450225208",
            "extra": "mean: 3.7617969930553072 msec\nrounds: 144"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 239.28445049424434,
            "unit": "iter/sec",
            "range": "stddev: 0.000438593006547044",
            "extra": "mean: 4.179126549738148 msec\nrounds: 191"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 195.57145750251462,
            "unit": "iter/sec",
            "range": "stddev: 0.00010629667181151817",
            "extra": "mean: 5.113220573033477 msec\nrounds: 178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "167f92f52ff244bb4d47fa28485826941849ff58",
          "message": "feat(pages): unify developer portal with API docs, benchmarks, and security analytics",
          "timestamp": "2026-11-02T07:25:32+03:00",
          "tree_id": "8d4652d7e081757db7910df7289ddd9f0cd41d99",
          "url": "https://github.com/stormsia/maily/commit/167f92f52ff244bb4d47fa28485826941849ff58"
        },
        "date": 1793593565921,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61084.246219917346,
            "unit": "iter/sec",
            "range": "stddev: 0.000004272143350916388",
            "extra": "mean: 16.370833101545852 usec\nrounds: 719"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59431.7388810988,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034600677366310323",
            "extra": "mean: 16.826026275297693 usec\nrounds: 16898"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74883.72356786889,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023804718824134857",
            "extra": "mean: 13.354036796710254 usec\nrounds: 26660"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49865.57290173417,
            "unit": "iter/sec",
            "range": "stddev: 0.000003018183853096554",
            "extra": "mean: 20.053915794181584 usec\nrounds: 33620"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 480914.6792122303,
            "unit": "iter/sec",
            "range": "stddev: 6.005549051853982e-7",
            "extra": "mean: 2.079370922172859 usec\nrounds: 30807"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4893.1202843612855,
            "unit": "iter/sec",
            "range": "stddev: 0.000009945889115902792",
            "extra": "mean: 204.3685709497193 usec\nrounds: 3580"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98550.99733739645,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012998373741419162",
            "extra": "mean: 10.147030745680105 usec\nrounds: 49633"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102906.11443420697,
            "unit": "iter/sec",
            "range": "stddev: 0.000001318368511554816",
            "extra": "mean: 9.717595552977079 usec\nrounds: 49831"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 221370.5456093948,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010062898222117065",
            "extra": "mean: 4.517312803504066 usec\nrounds: 24712"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1235494.9750442447,
            "unit": "iter/sec",
            "range": "stddev: 4.1153228267695837e-7",
            "extra": "mean: 809.3922032861273 nsec\nrounds: 36323"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 298.21764914003785,
            "unit": "iter/sec",
            "range": "stddev: 0.0005616138281451652",
            "extra": "mean: 3.3532555933013115 msec\nrounds: 209"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 201.4971148209132,
            "unit": "iter/sec",
            "range": "stddev: 0.0002656567696079249",
            "extra": "mean: 4.9628502169313 msec\nrounds: 189"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 265.363636240469,
            "unit": "iter/sec",
            "range": "stddev: 0.0006078172291023004",
            "extra": "mean: 3.7684138421053786 msec\nrounds: 171"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 220.10960726509407,
            "unit": "iter/sec",
            "range": "stddev: 0.0006163334670311597",
            "extra": "mean: 4.5431910602413055 msec\nrounds: 166"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 193.42950041343434,
            "unit": "iter/sec",
            "range": "stddev: 0.00037037682099474604",
            "extra": "mean: 5.169842231214006 msec\nrounds: 173"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "eaf794db73bc2a0db43f8b96b9412866ba4299b9",
          "message": "test(client): use dynamic __version__ and configure uv.lock for release-please",
          "timestamp": "2026-11-02T07:34:16+03:00",
          "tree_id": "1e15f100ab7c1af7aa424fa27680f5ebfeb9d72d",
          "url": "https://github.com/stormsia/maily/commit/eaf794db73bc2a0db43f8b96b9412866ba4299b9"
        },
        "date": 1793594105446,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 76590.0690391453,
            "unit": "iter/sec",
            "range": "stddev: 0.000003180903337933185",
            "extra": "mean: 13.05652302635866 usec\nrounds: 608"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 76495.31695328343,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021432299344898176",
            "extra": "mean: 13.072695686857687 usec\nrounds: 17551"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 83753.89297129099,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022260526410466908",
            "extra": "mean: 11.93974350950801 usec\nrounds: 24921"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 55283.55425018522,
            "unit": "iter/sec",
            "range": "stddev: 0.000008150132331825128",
            "extra": "mean: 18.088562024693804 usec\nrounds: 28666"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 550319.786939204,
            "unit": "iter/sec",
            "range": "stddev: 7.144480387356422e-7",
            "extra": "mean: 1.8171252855759557 usec\nrounds: 27138"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5380.535019975098,
            "unit": "iter/sec",
            "range": "stddev: 0.000008253616767017899",
            "extra": "mean: 185.85512338225206 usec\nrounds: 3477"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 87564.1911827984,
            "unit": "iter/sec",
            "range": "stddev: 0.000001188840261381884",
            "extra": "mean: 11.42019342030359 usec\nrounds: 44075"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 105032.01472787278,
            "unit": "iter/sec",
            "range": "stddev: 0.000009634798223702319",
            "extra": "mean: 9.520906578731235 usec\nrounds: 42303"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 218862.0288510075,
            "unit": "iter/sec",
            "range": "stddev: 0.000003966666441617912",
            "extra": "mean: 4.569088595449145 usec\nrounds: 9391"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1369132.0457890707,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014594929353997854",
            "extra": "mean: 730.3897407672398 nsec\nrounds: 28891"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 271.54869640190503,
            "unit": "iter/sec",
            "range": "stddev: 0.0009873429684649367",
            "extra": "mean: 3.682580742424012 msec\nrounds: 132"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 168.2472865099754,
            "unit": "iter/sec",
            "range": "stddev: 0.0015928633163489981",
            "extra": "mean: 5.943632261437452 msec\nrounds: 153"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 252.5231549676085,
            "unit": "iter/sec",
            "range": "stddev: 0.0008074656425514209",
            "extra": "mean: 3.9600328933331737 msec\nrounds: 150"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 200.6942825397621,
            "unit": "iter/sec",
            "range": "stddev: 0.00191925754815273",
            "extra": "mean: 4.98270298159529 msec\nrounds: 163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 203.80562018711015,
            "unit": "iter/sec",
            "range": "stddev: 0.00042429378495601003",
            "extra": "mean: 4.9066360342856035 msec\nrounds: 175"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "098aa43b21176afe2f288a3c864a2181f41f6e68",
          "message": "fix(ci): rename shadowed lines variable in lint_pr_commits to pass mypy",
          "timestamp": "2026-11-02T07:38:34+03:00",
          "tree_id": "be85229043d9a6ec531232496eb9aa6e61449eba",
          "url": "https://github.com/stormsia/maily/commit/098aa43b21176afe2f288a3c864a2181f41f6e68"
        },
        "date": 1793594345209,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 118882.76268098019,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019779295979230146",
            "extra": "mean: 8.411648395852664 usec\nrounds: 748"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 119925.32707936317,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012275996004753688",
            "extra": "mean: 8.338522181709193 usec\nrounds: 16207"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 142991.0497368087,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012231223112586397",
            "extra": "mean: 6.993444707487733 usec\nrounds: 29145"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 96390.2485732778,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014327521909967607",
            "extra": "mean: 10.374493424402573 usec\nrounds: 33229"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 829996.9379871159,
            "unit": "iter/sec",
            "range": "stddev: 2.4230391463067527e-7",
            "extra": "mean: 1.2048237219105535 usec\nrounds: 27814"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8634.970530264814,
            "unit": "iter/sec",
            "range": "stddev: 0.000004282484397631831",
            "extra": "mean: 115.80815435270887 usec\nrounds: 4859"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 151201.9361266573,
            "unit": "iter/sec",
            "range": "stddev: 7.35602440093107e-7",
            "extra": "mean: 6.613671925221448 usec\nrounds: 56606"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 189510.69234031183,
            "unit": "iter/sec",
            "range": "stddev: 6.478071271972127e-7",
            "extra": "mean: 5.276747119915854 usec\nrounds: 59720"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 384026.5430866813,
            "unit": "iter/sec",
            "range": "stddev: 4.1485855871943856e-7",
            "extra": "mean: 2.603986672281356 usec\nrounds: 23785"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2175100.4960712497,
            "unit": "iter/sec",
            "range": "stddev: 2.5141770630099104e-7",
            "extra": "mean: 459.74887220440553 nsec\nrounds: 28595"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 593.3810243110979,
            "unit": "iter/sec",
            "range": "stddev: 0.0005083399104474835",
            "extra": "mean: 1.6852578006871346 msec\nrounds: 291"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 365.8132414924654,
            "unit": "iter/sec",
            "range": "stddev: 0.00036527311389805635",
            "extra": "mean: 2.733635326922951 msec\nrounds: 312"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 542.506787268523,
            "unit": "iter/sec",
            "range": "stddev: 0.0002870765385079354",
            "extra": "mean: 1.8432949107142373 msec\nrounds: 224"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 435.5494897013304,
            "unit": "iter/sec",
            "range": "stddev: 0.00043539639316043905",
            "extra": "mean: 2.2959503423726444 msec\nrounds: 295"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 342.44149994397105,
            "unit": "iter/sec",
            "range": "stddev: 0.0002263497616794452",
            "extra": "mean: 2.9202068095240095 msec\nrounds: 273"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "cd848c9c6cef7a8f4652903cd60aabd009ad6484",
          "message": "fix(ci): exclude unreleased container URL in lychee, ignore changelog in typos, and whitelist pages in zizmor",
          "timestamp": "2026-11-02T07:45:58+03:00",
          "tree_id": "c7cbcffd511e62595575cb26a0254a97b089a65a",
          "url": "https://github.com/stormsia/maily/commit/cd848c9c6cef7a8f4652903cd60aabd009ad6484"
        },
        "date": 1793594795360,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62931.397420966394,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036498320828302955",
            "extra": "mean: 15.890319315662252 usec\nrounds: 761"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59050.22060473297,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029888936826537223",
            "extra": "mean: 16.93473774964777 usec\nrounds: 15428"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73568.88408735802,
            "unit": "iter/sec",
            "range": "stddev: 0.000002259529557379624",
            "extra": "mean: 13.592703116341529 usec\nrounds: 30581"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49041.114002130525,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029515775115191606",
            "extra": "mean: 20.391053921747297 usec\nrounds: 34550"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 466664.3247239391,
            "unit": "iter/sec",
            "range": "stddev: 5.979478576475298e-7",
            "extra": "mean: 2.142867896729758 usec\nrounds: 31271"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4728.442726604856,
            "unit": "iter/sec",
            "range": "stddev: 0.000011353568139530118",
            "extra": "mean: 211.4861187539488 usec\nrounds: 3402"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96899.60233784061,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012839399246626348",
            "extra": "mean: 10.31995979213102 usec\nrounds: 47329"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102288.13847841494,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014555256401127203",
            "extra": "mean: 9.776304612396697 usec\nrounds: 48478"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 211578.06623637333,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010597860631594505",
            "extra": "mean: 4.726387842503523 usec\nrounds: 25219"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1205706.3946724145,
            "unit": "iter/sec",
            "range": "stddev: 4.1612815810094827e-7",
            "extra": "mean: 829.3893143626362 nsec\nrounds: 38126"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 296.38937533984375,
            "unit": "iter/sec",
            "range": "stddev: 0.0005867666907134413",
            "extra": "mean: 3.37394010447705 msec\nrounds: 201"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 196.1625657489736,
            "unit": "iter/sec",
            "range": "stddev: 0.000526856793950344",
            "extra": "mean: 5.097812603448945 msec\nrounds: 174"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 271.4853282002389,
            "unit": "iter/sec",
            "range": "stddev: 0.00043869016708890704",
            "extra": "mean: 3.6834403045988253 msec\nrounds: 174"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 230.95571044456594,
            "unit": "iter/sec",
            "range": "stddev: 0.000521378249150866",
            "extra": "mean: 4.329834486772824 msec\nrounds: 189"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 188.36829482597756,
            "unit": "iter/sec",
            "range": "stddev: 0.000505935002545837",
            "extra": "mean: 5.308749017045791 msec\nrounds: 176"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "44cea5d455498f662b55475fe35f89946e25b2dc",
          "message": "fix(release): add concurrency group to release-please to avoid race conditions",
          "timestamp": "2026-11-02T07:49:43+03:00",
          "tree_id": "45b72a3078e1986c1331a2f504a9c8bc22c7587c",
          "url": "https://github.com/stormsia/maily/commit/44cea5d455498f662b55475fe35f89946e25b2dc"
        },
        "date": 1793595017860,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89208.2499511131,
            "unit": "iter/sec",
            "range": "stddev: 0.000001537593634088541",
            "extra": "mean: 11.209725564037056 usec\nrounds: 798"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 86897.51418866223,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013678044125550003",
            "extra": "mean: 11.507809047666324 usec\nrounds: 20602"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 104990.8372045119,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014720061202858861",
            "extra": "mean: 9.52464068890219 usec\nrounds: 32284"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 70250.10903529737,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018759863119050821",
            "extra": "mean: 14.234853350868782 usec\nrounds: 40198"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 576214.1565264722,
            "unit": "iter/sec",
            "range": "stddev: 3.855085682513003e-7",
            "extra": "mean: 1.7354658657263626 usec\nrounds: 30131"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6148.019153843843,
            "unit": "iter/sec",
            "range": "stddev: 0.000006072425558223048",
            "extra": "mean: 162.6540150537403 usec\nrounds: 3720"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 126071.10054841552,
            "unit": "iter/sec",
            "range": "stddev: 8.097252084483077e-7",
            "extra": "mean: 7.9320319696579995 usec\nrounds: 56929"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135625.504981893,
            "unit": "iter/sec",
            "range": "stddev: 8.888114921110846e-7",
            "extra": "mean: 7.373244436092662 usec\nrounds: 53425"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 272148.6825407118,
            "unit": "iter/sec",
            "range": "stddev: 6.027132251514151e-7",
            "extra": "mean: 3.674462028124667 usec\nrounds: 24821"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1686853.6931505483,
            "unit": "iter/sec",
            "range": "stddev: 3.90181998703675e-7",
            "extra": "mean: 592.819640529875 nsec\nrounds: 31659"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 447.7153519691607,
            "unit": "iter/sec",
            "range": "stddev: 0.0003626841873647787",
            "extra": "mean: 2.2335620067566535 msec\nrounds: 296"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 297.77575119128807,
            "unit": "iter/sec",
            "range": "stddev: 0.00029627759180388347",
            "extra": "mean: 3.3582318103451287 msec\nrounds: 232"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 417.78936551864706,
            "unit": "iter/sec",
            "range": "stddev: 0.00030783810010823084",
            "extra": "mean: 2.3935506322871385 msec\nrounds: 223"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 342.0898321056828,
            "unit": "iter/sec",
            "range": "stddev: 0.00043737090436380706",
            "extra": "mean: 2.9232087777781928 msec\nrounds: 261"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 257.18088412914597,
            "unit": "iter/sec",
            "range": "stddev: 0.00022831949270806092",
            "extra": "mean: 3.888313874439594 msec\nrounds: 223"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "723acc9015897fc22589c1bb69fa19f59e541088",
          "message": "Merge pull request #29 from stormsia/release-please--branches--main--components--maily\n\nchore(main): release 0.4.0",
          "timestamp": "2026-11-02T08:07:39+03:00",
          "tree_id": "626f3b098df6deeec0c7a7a65abbe43818523ec7",
          "url": "https://github.com/stormsia/maily/commit/723acc9015897fc22589c1bb69fa19f59e541088"
        },
        "date": 1793596099355,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 103736.2835483961,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021402674874870875",
            "extra": "mean: 9.639828667406134 usec\nrounds: 893"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 100829.20037639332,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017899412809367488",
            "extra": "mean: 9.917761881151698 usec\nrounds: 24177"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 118177.994546367,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015433003959595782",
            "extra": "mean: 8.46181223364432 usec\nrounds: 27923"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 79558.65874164582,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018458615564155383",
            "extra": "mean: 12.569342115826034 usec\nrounds: 44900"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 731552.5109745706,
            "unit": "iter/sec",
            "range": "stddev: 3.595179842863713e-7",
            "extra": "mean: 1.3669558712440273 usec\nrounds: 29074"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7355.192092423968,
            "unit": "iter/sec",
            "range": "stddev: 0.000005001108993916929",
            "extra": "mean: 135.95837979949223 usec\nrounds: 4089"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 119740.0820252494,
            "unit": "iter/sec",
            "range": "stddev: 9.552252884652693e-7",
            "extra": "mean: 8.351422373246175 usec\nrounds: 52527"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 152551.79419487866,
            "unit": "iter/sec",
            "range": "stddev: 8.849211825310251e-7",
            "extra": "mean: 6.555150696703974 usec\nrounds: 53465"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 334407.8990038928,
            "unit": "iter/sec",
            "range": "stddev: 6.119248440625021e-7",
            "extra": "mean: 2.9903599854510587 usec\nrounds: 27465"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1690761.5411369766,
            "unit": "iter/sec",
            "range": "stddev: 3.256633090640305e-7",
            "extra": "mean: 591.4494597076864 nsec\nrounds: 27671"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 463.7673051954578,
            "unit": "iter/sec",
            "range": "stddev: 0.0004730499235082967",
            "extra": "mean: 2.1562537695030985 msec\nrounds: 282"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 298.8475832379733,
            "unit": "iter/sec",
            "range": "stddev: 0.00048298282027904604",
            "extra": "mean: 3.34618734126987 msec\nrounds: 252"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 412.7098511188716,
            "unit": "iter/sec",
            "range": "stddev: 0.00039727703527565157",
            "extra": "mean: 2.423009766519901 msec\nrounds: 227"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 361.6528694195646,
            "unit": "iter/sec",
            "range": "stddev: 0.00026299496384508047",
            "extra": "mean: 2.7650824438499595 msec\nrounds: 187"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 271.95951532949374,
            "unit": "iter/sec",
            "range": "stddev: 0.00004515105598090356",
            "extra": "mean: 3.6770178781516267 msec\nrounds: 238"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "a6830dbb818f5a995290e2ae321974e3c935bf57",
          "message": "fix(ci): grant actions write and provide GH_REPO to release-please CD dispatch",
          "timestamp": "2026-11-02T08:12:58+03:00",
          "tree_id": "6aa552577ab1ddd8cbda89f7d4b7778ce869ce06",
          "url": "https://github.com/stormsia/maily/commit/a6830dbb818f5a995290e2ae321974e3c935bf57"
        },
        "date": 1793596418401,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 97828.20374755509,
            "unit": "iter/sec",
            "range": "stddev: 0.000002709895708268452",
            "extra": "mean: 10.222001035411957 usec\nrounds: 966"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 93379.6768624198,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024065341508271194",
            "extra": "mean: 10.708968306597827 usec\nrounds: 25021"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 104870.72493750574,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018399596065323405",
            "extra": "mean: 9.535549607346733 usec\nrounds: 45336"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 69551.97832416216,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024056174784186697",
            "extra": "mean: 14.37773624984874 usec\nrounds: 48254"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 644059.7816949032,
            "unit": "iter/sec",
            "range": "stddev: 4.0796642594022803e-7",
            "extra": "mean: 1.552650900462077 usec\nrounds: 45921"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6619.1155884470345,
            "unit": "iter/sec",
            "range": "stddev: 0.00001045643282076713",
            "extra": "mean: 151.07758531145674 usec\nrounds: 4929"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 108804.71634624369,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012735291768337452",
            "extra": "mean: 9.190778061658202 usec\nrounds: 56358"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 140165.4567994971,
            "unit": "iter/sec",
            "range": "stddev: 8.717296515842706e-7",
            "extra": "mean: 7.134425434295648 usec\nrounds: 57104"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 304982.88714866113,
            "unit": "iter/sec",
            "range": "stddev: 6.330187501434299e-7",
            "extra": "mean: 3.278872494614949 usec\nrounds: 27191"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1803963.6416792634,
            "unit": "iter/sec",
            "range": "stddev: 4.4289757453251555e-7",
            "extra": "mean: 554.3348972760481 nsec\nrounds: 24724"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 350.4220823322607,
            "unit": "iter/sec",
            "range": "stddev: 0.0004050454935233849",
            "extra": "mean: 2.853701437262242 msec\nrounds: 263"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 241.52537459576314,
            "unit": "iter/sec",
            "range": "stddev: 0.0006234301423177252",
            "extra": "mean: 4.140351719456735 msec\nrounds: 221"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 323.7930331370973,
            "unit": "iter/sec",
            "range": "stddev: 0.0006312043882351719",
            "extra": "mean: 3.0883925769230176 msec\nrounds: 182"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 288.08510729297416,
            "unit": "iter/sec",
            "range": "stddev: 0.0004980008140965543",
            "extra": "mean: 3.4711964439835796 msec\nrounds: 241"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 249.75588977460424,
            "unit": "iter/sec",
            "range": "stddev: 0.0000584484156936534",
            "extra": "mean: 4.003909581081208 msec\nrounds: 222"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "1fc522c78fd462bbbb124fc97dc055c4d48350c0",
          "message": "fix(db): bundle alembic migrations inside package to fix standalone pip install",
          "timestamp": "2026-11-02T08:30:53+03:00",
          "tree_id": "5494e249e2836cd038c266cecb60a1f72ab1b8f1",
          "url": "https://github.com/stormsia/maily/commit/1fc522c78fd462bbbb124fc97dc055c4d48350c0"
        },
        "date": 1793597501680,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 79562.9907479404,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028395696784421895",
            "extra": "mean: 12.568657746514969 usec\nrounds: 710"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 78500.77243242683,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020569540623525436",
            "extra": "mean: 12.738728155328612 usec\nrounds: 18643"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 82802.43724601246,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025480723407673198",
            "extra": "mean: 12.076939197199263 usec\nrounds: 24489"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 55702.44443933205,
            "unit": "iter/sec",
            "range": "stddev: 0.000002626120657569494",
            "extra": "mean: 17.952533503069933 usec\nrounds: 34564"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 538491.2904964928,
            "unit": "iter/sec",
            "range": "stddev: 4.340297406861574e-7",
            "extra": "mean: 1.8570402486509912 usec\nrounds: 28473"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5596.1420724415375,
            "unit": "iter/sec",
            "range": "stddev: 0.0000068026806534474055",
            "extra": "mean: 178.69453402988935 usec\nrounds: 3541"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 91448.6650583847,
            "unit": "iter/sec",
            "range": "stddev: 0.000001018369751403592",
            "extra": "mean: 10.935096749215067 usec\nrounds: 29685"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 114277.6761701428,
            "unit": "iter/sec",
            "range": "stddev: 0.000001523950112907589",
            "extra": "mean: 8.75061546151101 usec\nrounds: 49025"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 248467.31055588872,
            "unit": "iter/sec",
            "range": "stddev: 7.190385447174841e-7",
            "extra": "mean: 4.024674303282508 usec\nrounds: 22785"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1511929.7918432022,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010915255634675852",
            "extra": "mean: 661.4063730967919 nsec\nrounds: 31225"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 295.0336240473179,
            "unit": "iter/sec",
            "range": "stddev: 0.0004431980053674586",
            "extra": "mean: 3.389444180232211 msec\nrounds: 172"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 211.6112466510578,
            "unit": "iter/sec",
            "range": "stddev: 0.0005618386081049778",
            "extra": "mean: 4.725646749999908 msec\nrounds: 180"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 287.68736216950555,
            "unit": "iter/sec",
            "range": "stddev: 0.00042372863957606887",
            "extra": "mean: 3.4759955823530384 msec\nrounds: 170"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 252.22011388864235,
            "unit": "iter/sec",
            "range": "stddev: 0.0006333286113969917",
            "extra": "mean: 3.9647908510639636 msec\nrounds: 188"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 208.30564650282315,
            "unit": "iter/sec",
            "range": "stddev: 0.00024943928701363184",
            "extra": "mean: 4.80063798936169 msec\nrounds: 188"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0c0aa7f0d83d4b7d3b180614c26b7c39b095164",
          "message": "Merge pull request #30 from stormsia/release-please--branches--main--components--maily\n\nchore(main): release 0.4.1",
          "timestamp": "2026-11-02T08:34:14+03:00",
          "tree_id": "65b1c9ec97362e8271424e4fb575a108a1f14697",
          "url": "https://github.com/stormsia/maily/commit/d0c0aa7f0d83d4b7d3b180614c26b7c39b095164"
        },
        "date": 1793597692148,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 63321.28489317152,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032502006410897113",
            "extra": "mean: 15.792478021996654 usec\nrounds: 728"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59949.660727834016,
            "unit": "iter/sec",
            "range": "stddev: 0.000002875633331475423",
            "extra": "mean: 16.680661539352304 usec\nrounds: 17423"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 75444.16937213304,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022453439038624265",
            "extra": "mean: 13.254834778118347 usec\nrounds: 27109"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 50166.86282392353,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027544629442810454",
            "extra": "mean: 19.933476875159926 usec\nrounds: 40411"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 468846.2879635782,
            "unit": "iter/sec",
            "range": "stddev: 5.521155794718837e-7",
            "extra": "mean: 2.132895206110033 usec\nrounds: 31290"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4765.464979693318,
            "unit": "iter/sec",
            "range": "stddev: 0.000008550502252787353",
            "extra": "mean: 209.8431116923988 usec\nrounds: 3250"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97651.72291079827,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011402652994252592",
            "extra": "mean: 10.24047472171554 usec\nrounds: 51744"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103241.94844288124,
            "unit": "iter/sec",
            "range": "stddev: 0.000001187013488660161",
            "extra": "mean: 9.685985348806657 usec\nrounds: 49757"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 217120.3786139532,
            "unit": "iter/sec",
            "range": "stddev: 9.569149419900525e-7",
            "extra": "mean: 4.605739941979519 usec\nrounds: 24110"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1230711.2634215567,
            "unit": "iter/sec",
            "range": "stddev: 4.2807149050541715e-7",
            "extra": "mean: 812.5382693092888 nsec\nrounds: 36008"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 311.4290586595779,
            "unit": "iter/sec",
            "range": "stddev: 0.00040166452240887715",
            "extra": "mean: 3.2110041506855556 msec\nrounds: 219"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 198.1869522889034,
            "unit": "iter/sec",
            "range": "stddev: 0.0004801066985132392",
            "extra": "mean: 5.04574084444403 msec\nrounds: 180"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 282.2976518210736,
            "unit": "iter/sec",
            "range": "stddev: 0.0003751857627345125",
            "extra": "mean: 3.542360319149313 msec\nrounds: 141"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 242.62962203512927,
            "unit": "iter/sec",
            "range": "stddev: 0.000644519318869306",
            "extra": "mean: 4.121508295698595 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 195.77481686631856,
            "unit": "iter/sec",
            "range": "stddev: 0.00020062791634192895",
            "extra": "mean: 5.107909260274434 msec\nrounds: 146"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "stormsia",
            "username": "stormsia",
            "email": "157276367+stormsia@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d0c0aa7f0d83d4b7d3b180614c26b7c39b095164",
          "message": "Merge pull request #30 from stormsia/release-please--branches--main--components--maily\n\nchore(main): release 0.4.1",
          "timestamp": "2026-11-02T05:34:14Z",
          "url": "https://github.com/stormsia/maily/commit/d0c0aa7f0d83d4b7d3b180614c26b7c39b095164"
        },
        "date": 1793610269055,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62920.180165565,
            "unit": "iter/sec",
            "range": "stddev: 0.000003890514280475858",
            "extra": "mean: 15.893152202817127 usec\nrounds: 749"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59871.592197779224,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028718804910749074",
            "extra": "mean: 16.70241200027903 usec\nrounds: 12233"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73258.68055534162,
            "unit": "iter/sec",
            "range": "stddev: 0.000002247144262546287",
            "extra": "mean: 13.650259497160512 usec\nrounds: 27087"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48974.62472800119,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028734036315938802",
            "extra": "mean: 20.41873736764441 usec\nrounds: 34950"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 462942.42492575845,
            "unit": "iter/sec",
            "range": "stddev: 5.495791215154196e-7",
            "extra": "mean: 2.160095826517453 usec\nrounds: 33665"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4669.592984087944,
            "unit": "iter/sec",
            "range": "stddev: 0.000009132351527695048",
            "extra": "mean: 214.15142677479375 usec\nrounds: 3578"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96929.93417460738,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014094389992830048",
            "extra": "mean: 10.316730414761478 usec\nrounds: 51212"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102747.2498917203,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012869272416796588",
            "extra": "mean: 9.732620591342787 usec\nrounds: 48059"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 212034.85943665047,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013466095794932962",
            "extra": "mean: 4.716205640227612 usec\nrounds: 26240"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1217135.6019643736,
            "unit": "iter/sec",
            "range": "stddev: 4.057281458209959e-7",
            "extra": "mean: 821.6011415540457 nsec\nrounds: 39420"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 304.2427036188226,
            "unit": "iter/sec",
            "range": "stddev: 0.00039556134584288634",
            "extra": "mean: 3.2868495714292387 msec\nrounds: 217"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 209.36418359488758,
            "unit": "iter/sec",
            "range": "stddev: 0.0005205106376354805",
            "extra": "mean: 4.776366152173217 msec\nrounds: 184"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 284.9832910634782,
            "unit": "iter/sec",
            "range": "stddev: 0.0004188977766857019",
            "extra": "mean: 3.5089776536311263 msec\nrounds: 179"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 241.51234615014656,
            "unit": "iter/sec",
            "range": "stddev: 0.0003417420145690036",
            "extra": "mean: 4.140575071794909 msec\nrounds: 195"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 191.44913938258463,
            "unit": "iter/sec",
            "range": "stddev: 0.0005067213879612444",
            "extra": "mean: 5.223319379888348 msec\nrounds: 179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "ec2b44bc285a31c07a5b30ae0c9702c0a70d39e6",
          "message": "feat(dashboard): add github links, version check and manual gmail oauth callback",
          "timestamp": "2026-11-02T20:10:42+03:00",
          "tree_id": "b02d2a1373823bd52329ae472c70eb0b1bb1267f",
          "url": "https://github.com/stormsia/maily/commit/ec2b44bc285a31c07a5b30ae0c9702c0a70d39e6"
        },
        "date": 1793639496150,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 69294.48591703294,
            "unit": "iter/sec",
            "range": "stddev: 0.00000222795320343151",
            "extra": "mean: 14.431162693050515 usec\nrounds: 713"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 66925.83731671628,
            "unit": "iter/sec",
            "range": "stddev: 0.000001490942793980834",
            "extra": "mean: 14.941912422666496 usec\nrounds: 13097"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 81008.46880452771,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019428123723704967",
            "extra": "mean: 12.344388367751845 usec\nrounds: 15457"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 52650.41601762658,
            "unit": "iter/sec",
            "range": "stddev: 0.0000050081944365866104",
            "extra": "mean: 18.99320225058079 usec\nrounds: 36257"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 433575.3462351558,
            "unit": "iter/sec",
            "range": "stddev: 4.912844171556177e-7",
            "extra": "mean: 2.306404200984333 usec\nrounds: 28993"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4690.931845681482,
            "unit": "iter/sec",
            "range": "stddev: 0.0000078234843036405",
            "extra": "mean: 213.1772604883633 usec\nrounds: 3194"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97765.90865526952,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011213959748656164",
            "extra": "mean: 10.228514353874424 usec\nrounds: 46120"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 106106.11378874685,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010588479541062692",
            "extra": "mean: 9.42452761950137 usec\nrounds: 37908"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 206522.42317979393,
            "unit": "iter/sec",
            "range": "stddev: 0.000006598699696740246",
            "extra": "mean: 4.8420892250011125 usec\nrounds: 22348"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1310053.0263230847,
            "unit": "iter/sec",
            "range": "stddev: 7.63176605686102e-7",
            "extra": "mean: 763.3278805566306 nsec\nrounds: 30810"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 360.50838481287565,
            "unit": "iter/sec",
            "range": "stddev: 0.00046879607996396736",
            "extra": "mean: 2.773860587234488 msec\nrounds: 235"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 233.18800664226563,
            "unit": "iter/sec",
            "range": "stddev: 0.0003451195849326903",
            "extra": "mean: 4.288385214999941 msec\nrounds: 200"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 334.6635098301639,
            "unit": "iter/sec",
            "range": "stddev: 0.00038651290220023394",
            "extra": "mean: 2.988075994623624 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 268.41970246679205,
            "unit": "iter/sec",
            "range": "stddev: 0.000349622948885437",
            "extra": "mean: 3.7255089354840356 msec\nrounds: 217"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 201.4745293756051,
            "unit": "iter/sec",
            "range": "stddev: 0.0002724788757892175",
            "extra": "mean: 4.963406556149434 msec\nrounds: 187"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "1f50ac1b3c1ed13283cd0480023ed54656826560",
          "message": "feat(docker): enhance Docker setup with pre-built image instructions and new compose file",
          "timestamp": "2026-11-02T20:17:38+03:00",
          "tree_id": "0757e731be4a2106ef071c8c9363a3d100fcd2fb",
          "url": "https://github.com/stormsia/maily/commit/1f50ac1b3c1ed13283cd0480023ed54656826560"
        },
        "date": 1793639903496,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62011.331353801,
            "unit": "iter/sec",
            "range": "stddev: 0.000003899527655619611",
            "extra": "mean: 16.126084993959815 usec\nrounds: 753"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 60118.09501039187,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032171755377751173",
            "extra": "mean: 16.633926937091775 usec\nrounds: 17177"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 75203.40583839292,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022245309846666596",
            "extra": "mean: 13.297270101688385 usec\nrounds: 29015"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48737.46608862186,
            "unit": "iter/sec",
            "range": "stddev: 0.000002948763471638305",
            "extra": "mean: 20.518095835791872 usec\nrounds: 35060"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 445293.09290152526,
            "unit": "iter/sec",
            "range": "stddev: 6.858189079172362e-7",
            "extra": "mean: 2.2457119051274974 usec\nrounds: 28324"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4760.739459773472,
            "unit": "iter/sec",
            "range": "stddev: 0.000009966862066007438",
            "extra": "mean: 210.0514024028491 usec\nrounds: 3330"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96850.81026741971,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011449736482981573",
            "extra": "mean: 10.32515884212893 usec\nrounds: 49609"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 101983.16846996667,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016198736297223924",
            "extra": "mean: 9.805539629752658 usec\nrounds: 51691"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 215408.77095294397,
            "unit": "iter/sec",
            "range": "stddev: 9.251114287251504e-7",
            "extra": "mean: 4.642336500858871 usec\nrounds: 24098"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1192003.679341708,
            "unit": "iter/sec",
            "range": "stddev: 3.65029527717342e-7",
            "extra": "mean: 838.9235849945165 nsec\nrounds: 20899"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 299.2149443103314,
            "unit": "iter/sec",
            "range": "stddev: 0.0005401569872805727",
            "extra": "mean: 3.3420790606061708 msec\nrounds: 198"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 207.50599116243103,
            "unit": "iter/sec",
            "range": "stddev: 0.0004933770571454399",
            "extra": "mean: 4.819137965116499 msec\nrounds: 172"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 266.8084380806519,
            "unit": "iter/sec",
            "range": "stddev: 0.0005430107871039213",
            "extra": "mean: 3.748007398842896 msec\nrounds: 173"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 236.85811247869736,
            "unit": "iter/sec",
            "range": "stddev: 0.0005245473928369762",
            "extra": "mean: 4.221936878307001 msec\nrounds: 189"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 195.95621921627847,
            "unit": "iter/sec",
            "range": "stddev: 0.00007258646234201766",
            "extra": "mean: 5.103180720670528 msec\nrounds: 179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "df4d6073f9636bb4f6cc0ce645346636d32b8f85",
          "message": "fix(ci): enable oidc tokenless upload for codecov coverage",
          "timestamp": "2026-11-02T20:24:59+03:00",
          "tree_id": "c1dd3373be8c4f08eddfe7425cd9b42f0498617f",
          "url": "https://github.com/stormsia/maily/commit/df4d6073f9636bb4f6cc0ce645346636d32b8f85"
        },
        "date": 1793640341754,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 70227.63697221882,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023607839509502095",
            "extra": "mean: 14.239408345685725 usec\nrounds: 671"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 67375.82973444296,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017134128653756743",
            "extra": "mean: 14.842117773412646 usec\nrounds: 15360"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 80660.19355288296,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020031270946601006",
            "extra": "mean: 12.397689070066184 usec\nrounds: 25636"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 52269.486778511826,
            "unit": "iter/sec",
            "range": "stddev: 0.000005718122322950746",
            "extra": "mean: 19.1316207912549 usec\nrounds: 27829"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 434065.7978328927,
            "unit": "iter/sec",
            "range": "stddev: 5.325483696196623e-7",
            "extra": "mean: 2.3037981914091783 usec\nrounds: 24107"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4789.957956443447,
            "unit": "iter/sec",
            "range": "stddev: 0.000006372826542237611",
            "extra": "mean: 208.77009967379794 usec\nrounds: 2759"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97699.79972433423,
            "unit": "iter/sec",
            "range": "stddev: 0.000001105210025880317",
            "extra": "mean: 10.235435515953556 usec\nrounds: 43755"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 105106.89916643198,
            "unit": "iter/sec",
            "range": "stddev: 0.000001142910926622369",
            "extra": "mean: 9.514123315697342 usec\nrounds: 41041"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 202232.9856364403,
            "unit": "iter/sec",
            "range": "stddev: 8.148366396848259e-7",
            "extra": "mean: 4.9447917551775005 usec\nrounds: 20716"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1296720.6765126968,
            "unit": "iter/sec",
            "range": "stddev: 4.3117735941034773e-7",
            "extra": "mean: 771.1761045480704 nsec\nrounds: 28926"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 299.82856181259916,
            "unit": "iter/sec",
            "range": "stddev: 0.0006968050975619666",
            "extra": "mean: 3.3352392912621402 msec\nrounds: 206"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 195.38390707789782,
            "unit": "iter/sec",
            "range": "stddev: 0.0006570630931055803",
            "extra": "mean: 5.118128790419309 msec\nrounds: 167"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 264.0830488900205,
            "unit": "iter/sec",
            "range": "stddev: 0.0005754932666026877",
            "extra": "mean: 3.7866875750001583 msec\nrounds: 160"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 238.9821733127365,
            "unit": "iter/sec",
            "range": "stddev: 0.0002586597377205275",
            "extra": "mean: 4.184412528090041 msec\nrounds: 178"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 185.96426372290702,
            "unit": "iter/sec",
            "range": "stddev: 0.00008521798504348071",
            "extra": "mean: 5.377377244318476 msec\nrounds: 176"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "04ac7f359ce8955f338508bba8a6acdb85cc6678",
          "message": "feat(client): standalone maily-client packaging and publishing setup",
          "timestamp": "2026-11-02T20:46:41+03:00",
          "tree_id": "c201c510afbfb5e6236024a9f1f39621a5b58e00",
          "url": "https://github.com/stormsia/maily/commit/04ac7f359ce8955f338508bba8a6acdb85cc6678"
        },
        "date": 1793641658994,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 120967.5729824484,
            "unit": "iter/sec",
            "range": "stddev: 0.000001352417403675186",
            "extra": "mean: 8.266678212557785 usec\nrounds: 895"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 121066.36235886697,
            "unit": "iter/sec",
            "range": "stddev: 7.825920003083562e-7",
            "extra": "mean: 8.259932656073229 usec\nrounds: 19883"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 143595.46641006274,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013244802094092218",
            "extra": "mean: 6.964008161262694 usec\nrounds: 22668"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 97552.21194721485,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015888237381602534",
            "extra": "mean: 10.25092081501029 usec\nrounds: 46183"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 829091.0319337207,
            "unit": "iter/sec",
            "range": "stddev: 7.011033663552035e-7",
            "extra": "mean: 1.206140172168624 usec\nrounds: 31019"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8601.236276052916,
            "unit": "iter/sec",
            "range": "stddev: 0.000004537592395404814",
            "extra": "mean: 116.26235670145981 usec\nrounds: 4693"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 143486.07072848565,
            "unit": "iter/sec",
            "range": "stddev: 6.035814263223184e-7",
            "extra": "mean: 6.96931761336102 usec\nrounds: 61260"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 187260.5167668628,
            "unit": "iter/sec",
            "range": "stddev: 9.21580320887647e-7",
            "extra": "mean: 5.34015401252464 usec\nrounds: 62878"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 374303.4837063957,
            "unit": "iter/sec",
            "range": "stddev: 6.401578681522792e-7",
            "extra": "mean: 2.671628888136135 usec\nrounds: 25076"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2109584.5821016273,
            "unit": "iter/sec",
            "range": "stddev: 2.636178815503491e-7",
            "extra": "mean: 474.02697596688535 nsec\nrounds: 29656"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 622.9495657644419,
            "unit": "iter/sec",
            "range": "stddev: 0.0002075329966515156",
            "extra": "mean: 1.6052663890581047 msec\nrounds: 329"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 395.8954454832732,
            "unit": "iter/sec",
            "range": "stddev: 0.0002931102104513021",
            "extra": "mean: 2.5259194350652123 msec\nrounds: 308"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 542.8619715713027,
            "unit": "iter/sec",
            "range": "stddev: 0.0002734035191224416",
            "extra": "mean: 1.8420888777777542 msec\nrounds: 270"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 496.39718209092956,
            "unit": "iter/sec",
            "range": "stddev: 0.0002567605615905859",
            "extra": "mean: 2.014515867692458 msec\nrounds: 325"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 345.00149908763814,
            "unit": "iter/sec",
            "range": "stddev: 0.00020805150194913862",
            "extra": "mean: 2.8985381299632484 msec\nrounds: 277"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "2f5c63b61ca5eb297ac2b3c3959f8cc9642969c6",
          "message": "fix(ci): prevent test hangs with pytest-timeout, mocked api calls and stable concurrency",
          "timestamp": "2026-11-02T20:52:58+03:00",
          "tree_id": "d86a3ba384b3395e39c42d47d5ddaf4430619249",
          "url": "https://github.com/stormsia/maily/commit/2f5c63b61ca5eb297ac2b3c3959f8cc9642969c6"
        },
        "date": 1793642038255,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 123847.70932414949,
            "unit": "iter/sec",
            "range": "stddev: 0.000001344149581907734",
            "extra": "mean: 8.074432748551502 usec\nrounds: 855"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 124934.40337910195,
            "unit": "iter/sec",
            "range": "stddev: 6.746429608539427e-7",
            "extra": "mean: 8.004200387987543 usec\nrounds: 20620"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 141344.98317686332,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011573917720661062",
            "extra": "mean: 7.074888528223968 usec\nrounds: 30806"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 90863.37620441626,
            "unit": "iter/sec",
            "range": "stddev: 0.000005730206872470193",
            "extra": "mean: 11.005534262234432 usec\nrounds: 41124"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 746492.2982271549,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020559047373849894",
            "extra": "mean: 1.3395985496098228 usec\nrounds: 26200"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8498.741360237405,
            "unit": "iter/sec",
            "range": "stddev: 0.000008127796175747005",
            "extra": "mean: 117.6644820230258 usec\nrounds: 4172"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 145169.69317524586,
            "unit": "iter/sec",
            "range": "stddev: 9.511758889431041e-7",
            "extra": "mean: 6.888490139555648 usec\nrounds: 61407"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 187986.84223711822,
            "unit": "iter/sec",
            "range": "stddev: 7.052324831159478e-7",
            "extra": "mean: 5.319521239356979 usec\nrounds: 63679"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 377703.80014067487,
            "unit": "iter/sec",
            "range": "stddev: 4.2364168562771036e-7",
            "extra": "mean: 2.6475772804709736 usec\nrounds: 25828"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2143366.294051224,
            "unit": "iter/sec",
            "range": "stddev: 2.70826123152952e-7",
            "extra": "mean: 466.55581119075913 nsec\nrounds: 30424"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 629.9058524795211,
            "unit": "iter/sec",
            "range": "stddev: 0.00023447599257836186",
            "extra": "mean: 1.5875388299119049 msec\nrounds: 341"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 375.78767100441564,
            "unit": "iter/sec",
            "range": "stddev: 0.00040325759801897426",
            "extra": "mean: 2.6610771910828594 msec\nrounds: 314"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 533.0352192600604,
            "unit": "iter/sec",
            "range": "stddev: 0.00030860371938078683",
            "extra": "mean: 1.8760486434426653 msec\nrounds: 244"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 441.54631728046456,
            "unit": "iter/sec",
            "range": "stddev: 0.0008229706793718778",
            "extra": "mean: 2.2647680681816507 msec\nrounds: 308"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 344.3794256821736,
            "unit": "iter/sec",
            "range": "stddev: 0.00007073185632368594",
            "extra": "mean: 2.903773934865947 msec\nrounds: 261"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "7c20cf237f8c81c57a33238bb072b6edbaf67d3c",
          "message": "feat(release): add static files for version tracking in release process",
          "timestamp": "2026-11-02T21:05:17+03:00",
          "tree_id": "72c0dd3177ec0a883a2453a6f116059e120ebec5",
          "url": "https://github.com/stormsia/maily/commit/7c20cf237f8c81c57a33238bb072b6edbaf67d3c"
        },
        "date": 1793642770140,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 63267.50986045953,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029005570480580788",
            "extra": "mean: 15.805901041554549 usec\nrounds: 768"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 60570.53892801656,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027911210270333756",
            "extra": "mean: 16.50967644828822 usec\nrounds: 17141"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74647.63143661352,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022292051057891073",
            "extra": "mean: 13.396272336505982 usec\nrounds: 27220"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49578.33460364895,
            "unit": "iter/sec",
            "range": "stddev: 0.000003079766459548088",
            "extra": "mean: 20.17010066986801 usec\nrounds: 37022"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 461985.8776691762,
            "unit": "iter/sec",
            "range": "stddev: 6.345411227614166e-7",
            "extra": "mean: 2.1645683306278265 usec\nrounds: 34816"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4771.370507683977,
            "unit": "iter/sec",
            "range": "stddev: 0.000026644312324738887",
            "extra": "mean: 209.58338875372726 usec\nrounds: 3290"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97928.11626039296,
            "unit": "iter/sec",
            "range": "stddev: 0.000001323735440338682",
            "extra": "mean: 10.211571897706872 usec\nrounds: 51768"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103274.53875978969,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011683177642229248",
            "extra": "mean: 9.682928745157016 usec\nrounds: 50158"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 218017.89095712552,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010268095975118902",
            "extra": "mean: 4.586779532679067 usec\nrounds: 22983"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1233069.5676769398,
            "unit": "iter/sec",
            "range": "stddev: 4.124316897819354e-7",
            "extra": "mean: 810.9842511837878 nsec\nrounds: 39876"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 309.6817565704045,
            "unit": "iter/sec",
            "range": "stddev: 0.0004652687444969904",
            "extra": "mean: 3.2291214409094686 msec\nrounds: 220"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 200.78234538022733,
            "unit": "iter/sec",
            "range": "stddev: 0.0005116146274129149",
            "extra": "mean: 4.98051757541865 msec\nrounds: 179"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 289.10861718232917,
            "unit": "iter/sec",
            "range": "stddev: 0.00040004290075492196",
            "extra": "mean: 3.4589076235293956 msec\nrounds: 170"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 254.69760961786744,
            "unit": "iter/sec",
            "range": "stddev: 0.0004014760711421921",
            "extra": "mean: 3.926224519736711 msec\nrounds: 152"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 195.1598355568141,
            "unit": "iter/sec",
            "range": "stddev: 0.00014898844717587645",
            "extra": "mean: 5.124005137362827 msec\nrounds: 182"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e98597954ebd033fbeb5091a3cd3d42471693d29",
          "message": "Merge pull request #31 from stormsia/release-please--branches--main--components--maily\n\nchore(main): release 0.5.0",
          "timestamp": "2026-11-02T21:16:18+03:00",
          "tree_id": "8b106d7405fb18780d1d55371c5ed6fc52d1972e",
          "url": "https://github.com/stormsia/maily/commit/e98597954ebd033fbeb5091a3cd3d42471693d29"
        },
        "date": 1793643415639,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61940.41856882047,
            "unit": "iter/sec",
            "range": "stddev: 0.000002753607070718139",
            "extra": "mean: 16.144547019631855 usec\nrounds: 755"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59617.27387783258,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031506334182790197",
            "extra": "mean: 16.77366197671492 usec\nrounds: 17555"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74987.93327988246,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022720024594765405",
            "extra": "mean: 13.335478873215951 usec\nrounds: 26483"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49729.94664453387,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028195693546772707",
            "extra": "mean: 20.108607940964202 usec\nrounds: 31457"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 462961.2971960552,
            "unit": "iter/sec",
            "range": "stddev: 6.129603963109975e-7",
            "extra": "mean: 2.160007771830048 usec\nrounds: 31910"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4882.3964162205675,
            "unit": "iter/sec",
            "range": "stddev: 0.000008683658976254792",
            "extra": "mean: 204.81745330586935 usec\nrounds: 3373"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98167.19186251951,
            "unit": "iter/sec",
            "range": "stddev: 0.000001224106610592486",
            "extra": "mean: 10.186702716325764 usec\nrounds: 51688"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 101387.2469009531,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019481209992745396",
            "extra": "mean: 9.863173432225818 usec\nrounds: 50821"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 218090.26387301803,
            "unit": "iter/sec",
            "range": "stddev: 9.20587911452551e-7",
            "extra": "mean: 4.585257417003471 usec\nrounds: 25010"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1255300.366643223,
            "unit": "iter/sec",
            "range": "stddev: 3.4615252636841446e-7",
            "extra": "mean: 796.6220886831115 nsec\nrounds: 32460"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 291.7190354022025,
            "unit": "iter/sec",
            "range": "stddev: 0.0004456900510491593",
            "extra": "mean: 3.4279559392525334 msec\nrounds: 214"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 200.22063401752416,
            "unit": "iter/sec",
            "range": "stddev: 0.0003047942272044911",
            "extra": "mean: 4.994490227777801 msec\nrounds: 180"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 273.3064790064337,
            "unit": "iter/sec",
            "range": "stddev: 0.00042463898937472453",
            "extra": "mean: 3.6588960628937737 msec\nrounds: 159"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 245.63711348456772,
            "unit": "iter/sec",
            "range": "stddev: 0.0004284245646375486",
            "extra": "mean: 4.0710460476194505 msec\nrounds: 189"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 197.02154095830184,
            "unit": "iter/sec",
            "range": "stddev: 0.000058745460391498804",
            "extra": "mean: 5.075587142076219 msec\nrounds: 183"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "9f0e869b49daa3ec697268f2e536258e1416b132",
          "message": "fix(docker): specify name for maily_data volume in docker-compose files",
          "timestamp": "2026-11-02T22:09:10+03:00",
          "tree_id": "5c55e3429948e8be19c56561efbb708517c7fe02",
          "url": "https://github.com/stormsia/maily/commit/9f0e869b49daa3ec697268f2e536258e1416b132"
        },
        "date": 1793646611146,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62978.739961808074,
            "unit": "iter/sec",
            "range": "stddev: 0.000002999672937191115",
            "extra": "mean: 15.87837420384126 usec\nrounds: 628"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 60198.93083441044,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030134338587379347",
            "extra": "mean: 16.611590706663975 usec\nrounds: 17518"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73379.9835777552,
            "unit": "iter/sec",
            "range": "stddev: 0.000002229954948961423",
            "extra": "mean: 13.627694518906177 usec\nrounds: 21638"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48718.77633472401,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028892967871932776",
            "extra": "mean: 20.525967095919366 usec\nrounds: 31607"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 467153.3216900777,
            "unit": "iter/sec",
            "range": "stddev: 6.201400518608857e-7",
            "extra": "mean: 2.140624830370846 usec\nrounds: 32428"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4719.612417456394,
            "unit": "iter/sec",
            "range": "stddev: 0.000012721851416847795",
            "extra": "mean: 211.88180544260538 usec\nrounds: 3197"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 95780.04064549896,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016526631874740848",
            "extra": "mean: 10.440588595083183 usec\nrounds: 50031"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102578.15458672657,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012610488074319095",
            "extra": "mean: 9.748664362591276 usec\nrounds: 46729"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 214646.1796784258,
            "unit": "iter/sec",
            "range": "stddev: 0.000001094734920338668",
            "extra": "mean: 4.658829714547725 usec\nrounds: 25469"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1212240.2973559161,
            "unit": "iter/sec",
            "range": "stddev: 4.038732247746596e-7",
            "extra": "mean: 824.918955574365 nsec\nrounds: 39065"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 289.2069939930176,
            "unit": "iter/sec",
            "range": "stddev: 0.0005208688191181337",
            "extra": "mean: 3.4577310396032233 msec\nrounds: 202"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 195.49196319468268,
            "unit": "iter/sec",
            "range": "stddev: 0.000634091971336557",
            "extra": "mean: 5.115299798816485 msec\nrounds: 169"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 268.5972495213905,
            "unit": "iter/sec",
            "range": "stddev: 0.0005217490981093771",
            "extra": "mean: 3.7230463148147845 msec\nrounds: 162"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 245.28265444722905,
            "unit": "iter/sec",
            "range": "stddev: 0.0001936034645240983",
            "extra": "mean: 4.076929134078429 msec\nrounds: 179"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 193.36097885593105,
            "unit": "iter/sec",
            "range": "stddev: 0.0001556797085362604",
            "extra": "mean: 5.171674274286115 msec\nrounds: 175"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "ebd954e60785b79a4f1232a4c33d90b3967e8463",
          "message": "feat(client): remove legacy client module alias and standardize on maily_client",
          "timestamp": "2026-11-02T22:25:06+03:00",
          "tree_id": "5fb4f29fc7fbcbfa13299bd0276c107d026bb8dc",
          "url": "https://github.com/stormsia/maily/commit/ebd954e60785b79a4f1232a4c33d90b3967e8463"
        },
        "date": 1793647561612,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 63411.95705771581,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032932740923648284",
            "extra": "mean: 15.769896505320403 usec\nrounds: 744"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 61317.57326645205,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029712752033080203",
            "extra": "mean: 16.308538429180107 usec\nrounds: 16667"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74366.13802343808,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022036585724186857",
            "extra": "mean: 13.446980394286827 usec\nrounds: 27543"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49993.921074116726,
            "unit": "iter/sec",
            "range": "stddev: 0.0000060591008445210695",
            "extra": "mean: 20.002431866015975 usec\nrounds: 32781"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 478062.28385766846,
            "unit": "iter/sec",
            "range": "stddev: 6.100712764560268e-7",
            "extra": "mean: 2.091777648574607 usec\nrounds: 30960"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4864.468843396527,
            "unit": "iter/sec",
            "range": "stddev: 0.000011138684590421072",
            "extra": "mean: 205.5722900471428 usec\nrounds: 3396"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98245.63121337727,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011834851782194732",
            "extra": "mean: 10.178569648843974 usec\nrounds: 51372"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102221.77129482602,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016087852048925807",
            "extra": "mean: 9.782651849338627 usec\nrounds: 47017"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 213518.54554277545,
            "unit": "iter/sec",
            "range": "stddev: 0.000001008868623711055",
            "extra": "mean: 4.6834339258819275 usec\nrounds: 25933"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1254055.3411506934,
            "unit": "iter/sec",
            "range": "stddev: 3.726115042515478e-7",
            "extra": "mean: 797.4129746797475 nsec\nrounds: 36656"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 316.41709240340833,
            "unit": "iter/sec",
            "range": "stddev: 0.00045076297044140617",
            "extra": "mean: 3.160385529126455 msec\nrounds: 206"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 200.83300070152697,
            "unit": "iter/sec",
            "range": "stddev: 0.0003438451306547181",
            "extra": "mean: 4.9792613589744406 msec\nrounds: 195"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 282.7069745664034,
            "unit": "iter/sec",
            "range": "stddev: 0.0004476649277564193",
            "extra": "mean: 3.5372314444443105 msec\nrounds: 117"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 238.95300954998694,
            "unit": "iter/sec",
            "range": "stddev: 0.000631793619911283",
            "extra": "mean: 4.184923227722765 msec\nrounds: 202"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 194.94162651690192,
            "unit": "iter/sec",
            "range": "stddev: 0.0003505506475134653",
            "extra": "mean: 5.129740722222288 msec\nrounds: 180"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "a9b15137277eb99014d020f6860c9aca17e6bb47",
          "message": "docs: standardize api key examples and formatting across documentation and client",
          "timestamp": "2026-11-02T22:38:47+03:00",
          "tree_id": "a55e061e583328ea6de24caae230e3d83a1f3f55",
          "url": "https://github.com/stormsia/maily/commit/a9b15137277eb99014d020f6860c9aca17e6bb47"
        },
        "date": 1793648368764,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 96768.05962203557,
            "unit": "iter/sec",
            "range": "stddev: 0.000001892562148903347",
            "extra": "mean: 10.333988341875202 usec\nrounds: 772"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 94222.60785683595,
            "unit": "iter/sec",
            "range": "stddev: 0.000001851740794894913",
            "extra": "mean: 10.613164109397433 usec\nrounds: 20986"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 101646.85934638667,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016206685521076963",
            "extra": "mean: 9.837982269498895 usec\nrounds: 27918"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 66984.08181638912,
            "unit": "iter/sec",
            "range": "stddev: 0.000004162066317462817",
            "extra": "mean: 14.928920019253411 usec\nrounds: 29107"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 652970.8295270096,
            "unit": "iter/sec",
            "range": "stddev: 4.2699073160837627e-7",
            "extra": "mean: 1.53146198081217 usec\nrounds: 30432"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6705.198000175787,
            "unit": "iter/sec",
            "range": "stddev: 0.000005622611568920814",
            "extra": "mean: 149.1380269417523 usec\nrounds: 4120"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 109862.99270185422,
            "unit": "iter/sec",
            "range": "stddev: 7.950357778665923e-7",
            "extra": "mean: 9.102246128628556 usec\nrounds: 53082"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 138143.93667449267,
            "unit": "iter/sec",
            "range": "stddev: 7.892762489220258e-7",
            "extra": "mean: 7.238826575185064 usec\nrounds: 52184"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 297584.25201687467,
            "unit": "iter/sec",
            "range": "stddev: 5.715835188565628e-7",
            "extra": "mean: 3.3603928743625 usec\nrounds: 24840"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1832497.9542373132,
            "unit": "iter/sec",
            "range": "stddev: 3.8154298006812805e-7",
            "extra": "mean: 545.7032012983614 nsec\nrounds: 31550"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 377.4854489736184,
            "unit": "iter/sec",
            "range": "stddev: 0.00032680620163411355",
            "extra": "mean: 2.6491087344399538 msec\nrounds: 241"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 256.7313859802383,
            "unit": "iter/sec",
            "range": "stddev: 0.0003389658924570945",
            "extra": "mean: 3.8951217288133764 msec\nrounds: 236"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 342.02331106515936,
            "unit": "iter/sec",
            "range": "stddev: 0.0003679885236005175",
            "extra": "mean: 2.9237773205741773 msec\nrounds: 209"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 297.3544227674005,
            "unit": "iter/sec",
            "range": "stddev: 0.00046355660337934037",
            "extra": "mean: 3.3629901674011085 msec\nrounds: 227"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 243.43913656317534,
            "unit": "iter/sec",
            "range": "stddev: 0.0003680671180141361",
            "extra": "mean: 4.1078029363634725 msec\nrounds: 220"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "4a27b6ddc1b32a8b0ea2fe1d7b79195302e340a7",
          "message": "fix(dashboard): stop infinite spin on version refresh and sync icons",
          "timestamp": "2026-11-02T23:00:08+03:00",
          "tree_id": "03a284c798a8ce7b513e0f0d6709f8e5d2fb54c1",
          "url": "https://github.com/stormsia/maily/commit/4a27b6ddc1b32a8b0ea2fe1d7b79195302e340a7"
        },
        "date": 1793649659181,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 59349.99381634022,
            "unit": "iter/sec",
            "range": "stddev: 0.000004306020794452501",
            "extra": "mean: 16.849201418529557 usec\nrounds: 705"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58219.71350464166,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033958711562714202",
            "extra": "mean: 17.176312623391276 usec\nrounds: 14180"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 70649.19775983185,
            "unit": "iter/sec",
            "range": "stddev: 0.000002352706905188206",
            "extra": "mean: 14.154442395785528 usec\nrounds: 26413"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 46975.841832376915,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033623878665351584",
            "extra": "mean: 21.287537614935836 usec\nrounds: 33710"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 449871.2783119072,
            "unit": "iter/sec",
            "range": "stddev: 7.198857738271276e-7",
            "extra": "mean: 2.2228580667616544 usec\nrounds: 31388"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4765.744324162309,
            "unit": "iter/sec",
            "range": "stddev: 0.000011360728641901182",
            "extra": "mean: 209.83081172231655 usec\nrounds: 3054"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97932.53752055048,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012325759675591061",
            "extra": "mean: 10.21111088630943 usec\nrounds: 47941"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 101817.68679463957,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015078800595931719",
            "extra": "mean: 9.821476321858919 usec\nrounds: 47850"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 209987.83002542058,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013270888629630057",
            "extra": "mean: 4.762180741040767 usec\nrounds: 24560"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1190849.86770183,
            "unit": "iter/sec",
            "range": "stddev: 5.096228017404924e-7",
            "extra": "mean: 839.7364160856456 nsec\nrounds: 34839"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 273.47131302827887,
            "unit": "iter/sec",
            "range": "stddev: 0.00046538994683042334",
            "extra": "mean: 3.656690674157084 msec\nrounds: 178"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 147.41108204450873,
            "unit": "iter/sec",
            "range": "stddev: 0.0010183255145409641",
            "extra": "mean: 6.783750489654936 msec\nrounds: 145"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 216.7344029720366,
            "unit": "iter/sec",
            "range": "stddev: 0.0006334285135093184",
            "extra": "mean: 4.613942162790932 msec\nrounds: 129"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 200.50394947064456,
            "unit": "iter/sec",
            "range": "stddev: 0.0006655422352470503",
            "extra": "mean: 4.98743292907758 msec\nrounds: 141"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 178.38269331110106,
            "unit": "iter/sec",
            "range": "stddev: 0.0005140753484649794",
            "extra": "mean: 5.605924999999808 msec\nrounds: 165"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "fef12d1bcf016fc90536fb123195809abeaf4b43",
          "message": "Add comprehensive documentation for Docker setup, API usage, and supported providers\n\n- Introduced `CURL_GUIDE.md` for cURL commands and API authentication examples.\n- Added `DOCKER.md` detailing installation via Docker and Docker Compose.\n- Created `PROVIDERS.md` listing supported email providers and their capabilities.\n- Implemented `build_docs.py` script to synchronize documentation across various files.\n- Added tests to ensure documentation integrity and synchronization.",
          "timestamp": "2026-11-02T23:17:14+03:00",
          "tree_id": "ca9f6e0100a23c8ddb9eb0e20865051b65af7e55",
          "url": "https://github.com/stormsia/maily/commit/fef12d1bcf016fc90536fb123195809abeaf4b43"
        },
        "date": 1793650686241,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 69513.00084332515,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023881753565679295",
            "extra": "mean: 14.385798165351726 usec\nrounds: 654"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 66432.70610714586,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015207202122676772",
            "extra": "mean: 15.052826515709775 usec\nrounds: 14399"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 80052.33885243253,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019529891729739387",
            "extra": "mean: 12.491827401113008 usec\nrounds: 20678"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 53629.81546577633,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025943979795457184",
            "extra": "mean: 18.646344226900172 usec\nrounds: 19461"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 446753.2320163158,
            "unit": "iter/sec",
            "range": "stddev: 5.201735473537849e-7",
            "extra": "mean: 2.238372166859845 usec\nrounds: 27090"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4603.814277199668,
            "unit": "iter/sec",
            "range": "stddev: 0.00000593739539631976",
            "extra": "mean: 217.21119484608388 usec\nrounds: 3182"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97059.22581155597,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013217526226783426",
            "extra": "mean: 10.302987599978765 usec\nrounds: 45887"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 104248.51548899492,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015477999752898797",
            "extra": "mean: 9.592462734930415 usec\nrounds: 43526"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 210394.5637353053,
            "unit": "iter/sec",
            "range": "stddev: 9.419778001693424e-7",
            "extra": "mean: 4.7529745172412685 usec\nrounds: 21387"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1288049.2752496598,
            "unit": "iter/sec",
            "range": "stddev: 4.3108546984505587e-7",
            "extra": "mean: 776.3678138836515 nsec\nrounds: 31380"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 340.47064939440406,
            "unit": "iter/sec",
            "range": "stddev: 0.0004534550897820176",
            "extra": "mean: 2.937110737089092 msec\nrounds: 213"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 213.9866907656269,
            "unit": "iter/sec",
            "range": "stddev: 0.0005416323950904733",
            "extra": "mean: 4.673187834355874 msec\nrounds: 163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 312.3989440923432,
            "unit": "iter/sec",
            "range": "stddev: 0.0003407290964788362",
            "extra": "mean: 3.201035147239186 msec\nrounds: 163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 254.09414423180064,
            "unit": "iter/sec",
            "range": "stddev: 0.0005126757059762113",
            "extra": "mean: 3.935549176165733 msec\nrounds: 193"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 196.3427580552728,
            "unit": "iter/sec",
            "range": "stddev: 0.00017831403102197573",
            "extra": "mean: 5.093134118644132 msec\nrounds: 177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b8d50c2b3809d208b97ba73bc44ce756d81299b",
          "message": "Merge pull request #32 from stormsia/release-please--branches--main--components--maily\n\nchore(main): release 0.6.0",
          "timestamp": "2026-11-02T23:24:48+03:00",
          "tree_id": "93acd5ec8bd4669c60b9685a90d552beaaf6ef6e",
          "url": "https://github.com/stormsia/maily/commit/7b8d50c2b3809d208b97ba73bc44ce756d81299b"
        },
        "date": 1793651126218,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 96702.71445010796,
            "unit": "iter/sec",
            "range": "stddev: 0.000002250669975482281",
            "extra": "mean: 10.340971354179848 usec\nrounds: 768"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 94837.64788203494,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017370435625665682",
            "extra": "mean: 10.544335739366534 usec\nrounds: 20781"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 104614.67928597337,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016309730621807338",
            "extra": "mean: 9.55888797657557 usec\nrounds: 25209"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 66171.4955217343,
            "unit": "iter/sec",
            "range": "stddev: 0.0000047724118642202905",
            "extra": "mean: 15.11224723146156 usec\nrounds: 28896"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 710174.145973204,
            "unit": "iter/sec",
            "range": "stddev: 4.019910318129387e-7",
            "extra": "mean: 1.408105329756304 usec\nrounds: 30846"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7135.122456735493,
            "unit": "iter/sec",
            "range": "stddev: 0.000005282928623039298",
            "extra": "mean: 140.15176418675318 usec\nrounds: 3965"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 113746.48403780592,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010093718721827207",
            "extra": "mean: 8.791480531984005 usec\nrounds: 52779"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 142213.12355566135,
            "unit": "iter/sec",
            "range": "stddev: 0.000001030428650002398",
            "extra": "mean: 7.0316998529928645 usec\nrounds: 48986"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 294305.73884108337,
            "unit": "iter/sec",
            "range": "stddev: 7.257287031587551e-7",
            "extra": "mean: 3.3978270486256856 usec\nrounds: 19757"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1959814.8286497942,
            "unit": "iter/sec",
            "range": "stddev: 2.8600732920134037e-7",
            "extra": "mean: 510.25228780871385 nsec\nrounds: 25788"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 363.2591511917792,
            "unit": "iter/sec",
            "range": "stddev: 0.00029980374265739285",
            "extra": "mean: 2.752855631356303 msec\nrounds: 236"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 240.76275051835884,
            "unit": "iter/sec",
            "range": "stddev: 0.0005342104122097264",
            "extra": "mean: 4.153466422222765 msec\nrounds: 180"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 343.6248780232171,
            "unit": "iter/sec",
            "range": "stddev: 0.000295329027582701",
            "extra": "mean: 2.910150178161532 msec\nrounds: 174"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 293.01048389914763,
            "unit": "iter/sec",
            "range": "stddev: 0.0004026943029579494",
            "extra": "mean: 3.4128471674214698 msec\nrounds: 221"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 251.3949506638412,
            "unit": "iter/sec",
            "range": "stddev: 0.00010766130006928196",
            "extra": "mean: 3.9778046351343543 msec\nrounds: 222"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "57d6b6743f2a7d2471c3d3b87b7b26c97a8e2f7f",
          "message": "Merge branch 'main' of https://github.com/stormsia/maily",
          "timestamp": "2026-11-02T23:57:58+03:00",
          "tree_id": "b13f275d0aa3ed9a5b5cee59895b1b2cd47b9096",
          "url": "https://github.com/stormsia/maily/commit/57d6b6743f2a7d2471c3d3b87b7b26c97a8e2f7f"
        },
        "date": 1793653112154,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 70520.32244622795,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024583824738021333",
            "extra": "mean: 14.180309523719272 usec\nrounds: 588"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 67923.38998165174,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019357794138592767",
            "extra": "mean: 14.722468950241318 usec\nrounds: 17633"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 80807.70276319476,
            "unit": "iter/sec",
            "range": "stddev: 0.000001946714620422385",
            "extra": "mean: 12.375057894300975 usec\nrounds: 24752"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 53170.05640527321,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027138512848765536",
            "extra": "mean: 18.807578317724406 usec\nrounds: 21566"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 446701.98964641977,
            "unit": "iter/sec",
            "range": "stddev: 5.334237261035186e-7",
            "extra": "mean: 2.238628936467319 usec\nrounds: 28960"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4673.9782286615855,
            "unit": "iter/sec",
            "range": "stddev: 0.000008480803063398026",
            "extra": "mean: 213.9505044905514 usec\nrounds: 3229"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97154.98287133296,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012531626266595946",
            "extra": "mean: 10.292832857830343 usec\nrounds: 46966"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 101274.84918045762,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020127073675349262",
            "extra": "mean: 9.874119863838454 usec\nrounds: 45243"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 205714.20798866032,
            "unit": "iter/sec",
            "range": "stddev: 8.121221788151327e-7",
            "extra": "mean: 4.861112947799519 usec\nrounds: 22444"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1237061.78287275,
            "unit": "iter/sec",
            "range": "stddev: 7.025463234312607e-7",
            "extra": "mean: 808.3670628622634 nsec\nrounds: 30962"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 341.8071045693677,
            "unit": "iter/sec",
            "range": "stddev: 0.0008729676561985187",
            "extra": "mean: 2.9256267252252384 msec\nrounds: 222"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 236.2167786220457,
            "unit": "iter/sec",
            "range": "stddev: 0.00048303973548610506",
            "extra": "mean: 4.233399531707406 msec\nrounds: 205"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 331.67012177657136,
            "unit": "iter/sec",
            "range": "stddev: 0.0003643461695447328",
            "extra": "mean: 3.015043967914744 msec\nrounds: 187"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 274.7581256782106,
            "unit": "iter/sec",
            "range": "stddev: 0.000642202396473024",
            "extra": "mean: 3.6395647900552848 msec\nrounds: 181"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 201.45146789878282,
            "unit": "iter/sec",
            "range": "stddev: 0.00012718221994979917",
            "extra": "mean: 4.963974750000032 msec\nrounds: 184"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "1943092833bd4807284e924dd18f935a3853bb12",
          "message": "docs: redesign README with animated carousel, WebP/AVIF assets, infographics, and SEO optimizations",
          "timestamp": "2026-11-03T01:58:16+03:00",
          "tree_id": "e240d91e1022088889f425845cd33e4ea6b718aa",
          "url": "https://github.com/stormsia/maily/commit/1943092833bd4807284e924dd18f935a3853bb12"
        },
        "date": 1793660348345,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 90353.14279534067,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016998393750117204",
            "extra": "mean: 11.06768363625275 usec\nrounds: 825"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85524.65272299678,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012559161226862436",
            "extra": "mean: 11.692535054645237 usec\nrounds: 20411"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 104193.55906546398,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016585462229493385",
            "extra": "mean: 9.597522236203757 usec\nrounds: 25454"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 69990.2997845973,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020105531441149777",
            "extra": "mean: 14.287694195875828 usec\nrounds: 43021"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 567162.4839292814,
            "unit": "iter/sec",
            "range": "stddev: 4.515266438210495e-7",
            "extra": "mean: 1.7631631645873962 usec\nrounds: 30601"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6162.286547074639,
            "unit": "iter/sec",
            "range": "stddev: 0.0000074472579400254925",
            "extra": "mean: 162.2774261405809 usec\nrounds: 4055"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 125896.00668199468,
            "unit": "iter/sec",
            "range": "stddev: 8.19169657767643e-7",
            "extra": "mean: 7.943063694831375 usec\nrounds: 55970"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135323.9482704481,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017029685226933234",
            "extra": "mean: 7.389675018951386 usec\nrounds: 56671"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 272417.0001154959,
            "unit": "iter/sec",
            "range": "stddev: 5.711588295869317e-7",
            "extra": "mean: 3.67084286067328 usec\nrounds: 24246"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1692420.0371721645,
            "unit": "iter/sec",
            "range": "stddev: 2.8709275116440834e-7",
            "extra": "mean: 590.8698656575131 nsec\nrounds: 33573"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 437.22034121340994,
            "unit": "iter/sec",
            "range": "stddev: 0.00027897268418748303",
            "extra": "mean: 2.287176294736694 msec\nrounds: 285"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 301.4439867824146,
            "unit": "iter/sec",
            "range": "stddev: 0.00032983213244723407",
            "extra": "mean: 3.317365891666668 msec\nrounds: 240"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 427.2150155899629,
            "unit": "iter/sec",
            "range": "stddev: 0.0003062582808416344",
            "extra": "mean: 2.3407416956518943 msec\nrounds: 230"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 361.21961440592094,
            "unit": "iter/sec",
            "range": "stddev: 0.00038539843962625983",
            "extra": "mean: 2.7683989465650916 msec\nrounds: 262"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 263.4902863106991,
            "unit": "iter/sec",
            "range": "stddev: 0.00004461528812818018",
            "extra": "mean: 3.7952063205124493 msec\nrounds: 234"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "2b0d3355895751050b3b27e2683b971925d1763e",
          "message": "feat(docs): upgrade GitHub Pages documentation portal with dark UI, live simulator, and SEO",
          "timestamp": "2026-11-03T02:23:36+03:00",
          "tree_id": "2cdc9257c90287e630c85fb05b2fb0e8988e0805",
          "url": "https://github.com/stormsia/maily/commit/2b0d3355895751050b3b27e2683b971925d1763e"
        },
        "date": 1793661858342,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62787.85499447079,
            "unit": "iter/sec",
            "range": "stddev: 0.000003396505971911127",
            "extra": "mean: 15.926646962028912 usec\nrounds: 609"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59557.7123739044,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032046816222281327",
            "extra": "mean: 16.790436706534024 usec\nrounds: 16068"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73786.68599039278,
            "unit": "iter/sec",
            "range": "stddev: 0.000002543001975606878",
            "extra": "mean: 13.552580476784152 usec\nrounds: 27014"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49048.820846510076,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030549560496847208",
            "extra": "mean: 20.387849957276842 usec\nrounds: 37456"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 450097.80918610166,
            "unit": "iter/sec",
            "range": "stddev: 6.939406008861009e-7",
            "extra": "mean: 2.2217393188566503 usec\nrounds: 31153"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4706.308668904805,
            "unit": "iter/sec",
            "range": "stddev: 0.000012094774849349945",
            "extra": "mean: 212.48075091358336 usec\nrounds: 3284"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 95976.37080594443,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017339792107599895",
            "extra": "mean: 10.419231229548258 usec\nrounds: 51637"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102846.32195750074,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012638387191231857",
            "extra": "mean: 9.723245138637342 usec\nrounds: 49266"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 210197.76728760923,
            "unit": "iter/sec",
            "range": "stddev: 0.000001300378444684904",
            "extra": "mean: 4.757424462229043 usec\nrounds: 24127"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1199109.0649868005,
            "unit": "iter/sec",
            "range": "stddev: 4.1187345377932164e-7",
            "extra": "mean: 833.95249789977 nsec\nrounds: 38672"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 301.7744204717523,
            "unit": "iter/sec",
            "range": "stddev: 0.0003167725321665491",
            "extra": "mean: 3.31373347826081 msec\nrounds: 207"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 200.2470163416822,
            "unit": "iter/sec",
            "range": "stddev: 0.00059707050930657",
            "extra": "mean: 4.993832209183564 msec\nrounds: 196"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 266.9290245572479,
            "unit": "iter/sec",
            "range": "stddev: 0.00034710135195628686",
            "extra": "mean: 3.7463142183907823 msec\nrounds: 174"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 234.92641575122352,
            "unit": "iter/sec",
            "range": "stddev: 0.0006423518999419712",
            "extra": "mean: 4.256652010810717 msec\nrounds: 185"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 186.8740434180193,
            "unit": "iter/sec",
            "range": "stddev: 0.0006960635624723978",
            "extra": "mean: 5.35119796045241 msec\nrounds: 177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "5400e7603b4f52f5423c445252fa9d163ef0eee0",
          "message": "fix(docs): remove simulator widget, fix ReDoc CDN loading, and overhaul benchmark visual analytics",
          "timestamp": "2026-11-03T03:01:33+03:00",
          "tree_id": "bc8c7e97961dfe8bf0bdd5832b34cd47082063d5",
          "url": "https://github.com/stormsia/maily/commit/5400e7603b4f52f5423c445252fa9d163ef0eee0"
        },
        "date": 1793664133023,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61397.320177903755,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030982903859352627",
            "extra": "mean: 16.287355817850326 usec\nrounds: 593"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58533.30130132396,
            "unit": "iter/sec",
            "range": "stddev: 0.000003570338698213367",
            "extra": "mean: 17.08429180941108 usec\nrounds: 17508"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 72695.3258754917,
            "unit": "iter/sec",
            "range": "stddev: 0.000002340319460584654",
            "extra": "mean: 13.756042605995624 usec\nrounds: 28212"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48552.63368297736,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030587725408129536",
            "extra": "mean: 20.596205069522355 usec\nrounds: 32823"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 457303.8288452102,
            "unit": "iter/sec",
            "range": "stddev: 6.202019843056961e-7",
            "extra": "mean: 2.1867299963903943 usec\nrounds: 32844"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4661.102581441288,
            "unit": "iter/sec",
            "range": "stddev: 0.000007764453196964025",
            "extra": "mean: 214.54151298484916 usec\nrounds: 3273"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97233.82911568516,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011606620470537612",
            "extra": "mean: 10.284486470343955 usec\nrounds: 51664"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102430.20992445246,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013934738600598161",
            "extra": "mean: 9.762744806806031 usec\nrounds: 50209"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 208381.1851589248,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011713784731027342",
            "extra": "mean: 4.7988977471134735 usec\nrounds: 25212"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1192452.3888621398,
            "unit": "iter/sec",
            "range": "stddev: 6.94531056822018e-7",
            "extra": "mean: 838.6079053053166 nsec\nrounds: 38733"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 292.8250055611048,
            "unit": "iter/sec",
            "range": "stddev: 0.0004469045903992748",
            "extra": "mean: 3.415008899543337 msec\nrounds: 219"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 193.24186347696556,
            "unit": "iter/sec",
            "range": "stddev: 0.0007706096295184018",
            "extra": "mean: 5.174862123595698 msec\nrounds: 178"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 264.0465447114743,
            "unit": "iter/sec",
            "range": "stddev: 0.0002848502853360813",
            "extra": "mean: 3.7872110808823787 msec\nrounds: 136"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 243.56580036901215,
            "unit": "iter/sec",
            "range": "stddev: 0.0002744210426556088",
            "extra": "mean: 4.105666717104614 msec\nrounds: 152"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 195.68553162509755,
            "unit": "iter/sec",
            "range": "stddev: 0.00014408174285283516",
            "extra": "mean: 5.110239840908839 msec\nrounds: 176"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "8be77255dcded7743b87e6d5c13ce558079aacae",
          "message": "docs: remove workstation guide section from README",
          "timestamp": "2026-11-03T03:08:51+03:00",
          "tree_id": "10ce352f945323fa770773c0c44659042d7acf6d",
          "url": "https://github.com/stormsia/maily/commit/8be77255dcded7743b87e6d5c13ce558079aacae"
        },
        "date": 1793664569622,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 63684.931227323876,
            "unit": "iter/sec",
            "range": "stddev: 0.000003816935003085696",
            "extra": "mean: 15.702301639150583 usec\nrounds: 610"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 61418.63621351245,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029744715568107234",
            "extra": "mean: 16.281703105937645 usec\nrounds: 17225"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74563.7860810896,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028405795171919013",
            "extra": "mean: 13.41133615335037 usec\nrounds: 29314"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 50328.355658522276,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028485928415237297",
            "extra": "mean: 19.86951464866042 usec\nrounds: 33928"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 477068.78289857367,
            "unit": "iter/sec",
            "range": "stddev: 6.110679743815743e-7",
            "extra": "mean: 2.0961337984099524 usec\nrounds: 30247"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4817.429420652303,
            "unit": "iter/sec",
            "range": "stddev: 0.000010608380695706471",
            "extra": "mean: 207.57958501955494 usec\nrounds: 2817"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97649.68792888432,
            "unit": "iter/sec",
            "range": "stddev: 0.00000128176962521036",
            "extra": "mean: 10.240688129267484 usec\nrounds: 49559"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103102.8855821823,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013329322783373884",
            "extra": "mean: 9.69904958870341 usec\nrounds: 47531"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 214851.18835475543,
            "unit": "iter/sec",
            "range": "stddev: 9.116262146775861e-7",
            "extra": "mean: 4.654384309705711 usec\nrounds: 23403"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1240032.5593757126,
            "unit": "iter/sec",
            "range": "stddev: 3.757255011007377e-7",
            "extra": "mean: 806.4304380067603 nsec\nrounds: 38038"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 291.43015575684376,
            "unit": "iter/sec",
            "range": "stddev: 0.0004473897785623973",
            "extra": "mean: 3.4313538947368065 msec\nrounds: 228"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 195.59845304408978,
            "unit": "iter/sec",
            "range": "stddev: 0.0004953478632100458",
            "extra": "mean: 5.1125148713450725 msec\nrounds: 171"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 276.6759159425424,
            "unit": "iter/sec",
            "range": "stddev: 0.0005358631216512272",
            "extra": "mean: 3.6143369999999244 msec\nrounds: 161"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 232.67930169114877,
            "unit": "iter/sec",
            "range": "stddev: 0.0005554613989577811",
            "extra": "mean: 4.297760878306953 msec\nrounds: 189"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 196.1441690083832,
            "unit": "iter/sec",
            "range": "stddev: 0.00012284827927603923",
            "extra": "mean: 5.098290737142739 msec\nrounds: 175"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "b76655ef6e5c948f48662f89fc7ab8e3b67eef4f",
          "message": "fix(docs): synchronize hero action buttons with portal tabs and harden router accessibility",
          "timestamp": "2026-11-03T03:31:01+03:00",
          "tree_id": "dc0010b56b120bb0fa7747df9ede7df4a2f75e42",
          "url": "https://github.com/stormsia/maily/commit/b76655ef6e5c948f48662f89fc7ab8e3b67eef4f"
        },
        "date": 1793665904765,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 64119.312195940074,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034544623071068556",
            "extra": "mean: 15.595925248607367 usec\nrounds: 602"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 60628.32432235282,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030460208320925277",
            "extra": "mean: 16.49394092904715 usec\nrounds: 16878"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73706.58272165948,
            "unit": "iter/sec",
            "range": "stddev: 0.000002432571618164888",
            "extra": "mean: 13.567309229032254 usec\nrounds: 28584"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49096.212390243374,
            "unit": "iter/sec",
            "range": "stddev: 0.000002852283157055933",
            "extra": "mean: 20.3681699934703 usec\nrounds: 31260"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 459640.7613962873,
            "unit": "iter/sec",
            "range": "stddev: 6.051718614639687e-7",
            "extra": "mean: 2.175612095329014 usec\nrounds: 25117"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4799.946639942776,
            "unit": "iter/sec",
            "range": "stddev: 0.000007784083623662955",
            "extra": "mean: 208.3356493337855 usec\nrounds: 3000"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96801.29762374159,
            "unit": "iter/sec",
            "range": "stddev: 0.000001124748121756541",
            "extra": "mean: 10.330440030741272 usec\nrounds: 50951"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102588.08604957662,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013091246622429093",
            "extra": "mean: 9.747720602924018 usec\nrounds: 50158"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 214375.12406103348,
            "unit": "iter/sec",
            "range": "stddev: 9.897422456306148e-7",
            "extra": "mean: 4.664720332547987 usec\nrounds: 25137"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1162823.8018573537,
            "unit": "iter/sec",
            "range": "stddev: 3.9335734356467014e-7",
            "extra": "mean: 859.9755168433268 nsec\nrounds: 37781"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 300.4101821489843,
            "unit": "iter/sec",
            "range": "stddev: 0.0004079302606789288",
            "extra": "mean: 3.328781976850784 msec\nrounds: 216"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 202.94559729662416,
            "unit": "iter/sec",
            "range": "stddev: 0.0006190398268569905",
            "extra": "mean: 4.927428893854768 msec\nrounds: 179"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 267.4335330568592,
            "unit": "iter/sec",
            "range": "stddev: 0.0005401158986561456",
            "extra": "mean: 3.739246864705592 msec\nrounds: 170"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 252.7106412930612,
            "unit": "iter/sec",
            "range": "stddev: 0.0001876507897826489",
            "extra": "mean: 3.9570949402179263 msec\nrounds: 184"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 195.19043059127367,
            "unit": "iter/sec",
            "range": "stddev: 0.00007546824012951514",
            "extra": "mean: 5.123201977529255 msec\nrounds: 178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "21ef24db3faa63ab74516ec81601ef9d23599383",
          "message": "chore(metadata): optimize package descriptions, OCI labels, SEO keywords, and release notes",
          "timestamp": "2026-11-03T03:48:31+03:00",
          "tree_id": "a582c6986e7f201fc85d1cbee64fba5c723edd66",
          "url": "https://github.com/stormsia/maily/commit/21ef24db3faa63ab74516ec81601ef9d23599383"
        },
        "date": 1793666951217,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 128461.743585474,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012241248348730635",
            "extra": "mean: 7.784418707773762 usec\nrounds: 898"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 128639.08775761047,
            "unit": "iter/sec",
            "range": "stddev: 8.641169615730839e-7",
            "extra": "mean: 7.77368696740341 usec\nrounds: 24876"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 143763.58926009192,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013671936819363355",
            "extra": "mean: 6.955864173583172 usec\nrounds: 30885"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 95596.19842616671,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014178869196494251",
            "extra": "mean: 10.460667018807714 usec\nrounds: 45408"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 881241.1766856032,
            "unit": "iter/sec",
            "range": "stddev: 2.3276675293806713e-7",
            "extra": "mean: 1.1347631346064142 usec\nrounds: 29350"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 9015.700834491638,
            "unit": "iter/sec",
            "range": "stddev: 0.000012203900789943648",
            "extra": "mean: 110.91761121600996 usec\nrounds: 4779"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 149357.39955388717,
            "unit": "iter/sec",
            "range": "stddev: 5.986279541209089e-7",
            "extra": "mean: 6.695349564111864 usec\nrounds: 63316"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 195677.68875784878,
            "unit": "iter/sec",
            "range": "stddev: 5.013232046008962e-7",
            "extra": "mean: 5.110444662076423 usec\nrounds: 60772"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 401228.7420225503,
            "unit": "iter/sec",
            "range": "stddev: 3.853191391458857e-7",
            "extra": "mean: 2.492343880847392 usec\nrounds: 24366"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2072314.8342193542,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021895883067375144",
            "extra": "mean: 482.5521602641532 nsec\nrounds: 31154"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 582.572252100771,
            "unit": "iter/sec",
            "range": "stddev: 0.0011356082160625114",
            "extra": "mean: 1.7165252831626865 msec\nrounds: 392"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 424.54642153475237,
            "unit": "iter/sec",
            "range": "stddev: 0.0002665878651322693",
            "extra": "mean: 2.3554550204073323 msec\nrounds: 343"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 629.5374328186381,
            "unit": "iter/sec",
            "range": "stddev: 0.00021265253121813838",
            "extra": "mean: 1.588467893835453 msec\nrounds: 292"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 509.1982005735165,
            "unit": "iter/sec",
            "range": "stddev: 0.00022783351305866908",
            "extra": "mean: 1.9638718260859664 msec\nrounds: 322"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 363.57465956118295,
            "unit": "iter/sec",
            "range": "stddev: 0.000035395518516088955",
            "extra": "mean: 2.7504667162638663 msec\nrounds: 289"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d19a942fc9aae0d151d41903b29fb0c3f4d69c1",
          "message": "Merge pull request #33 from stormsia/release-please--branches--main--components--maily\n\nchore(main): release 0.7.0",
          "timestamp": "2026-11-03T04:02:32+03:00",
          "tree_id": "cfe8b0c7b256f57ebe0befbf2046f680c208e94f",
          "url": "https://github.com/stormsia/maily/commit/1d19a942fc9aae0d151d41903b29fb0c3f4d69c1"
        },
        "date": 1793667799048,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 88146.08802963224,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015979806013963625",
            "extra": "mean: 11.344802955564267 usec\nrounds: 812"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85014.53885884426,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011314456405150984",
            "extra": "mean: 11.762693927686554 usec\nrounds: 19943"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 103777.28534816408,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015057285817007589",
            "extra": "mean: 9.636020027360361 usec\nrounds: 29959"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 69087.63781923208,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023388216462538608",
            "extra": "mean: 14.474369533613258 usec\nrounds: 32357"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 572749.1075643905,
            "unit": "iter/sec",
            "range": "stddev: 3.7565876941433606e-7",
            "extra": "mean: 1.7459651822985622 usec\nrounds: 31708"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6085.042105084779,
            "unit": "iter/sec",
            "range": "stddev: 0.000007435520130112912",
            "extra": "mean: 164.33740025634017 usec\nrounds: 3123"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 125711.35779918151,
            "unit": "iter/sec",
            "range": "stddev: 0.00000113327650824313",
            "extra": "mean: 7.9547307220836565 usec\nrounds: 55504"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 131821.54055059172,
            "unit": "iter/sec",
            "range": "stddev: 0.000002656730795383199",
            "extra": "mean: 7.586013604629439 usec\nrounds: 54834"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 262871.30846451054,
            "unit": "iter/sec",
            "range": "stddev: 8.923384211278585e-7",
            "extra": "mean: 3.8041428174159484 usec\nrounds: 25158"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1685289.8100545816,
            "unit": "iter/sec",
            "range": "stddev: 2.722107319688073e-7",
            "extra": "mean: 593.3697539935954 nsec\nrounds: 34431"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 463.782401012627,
            "unit": "iter/sec",
            "range": "stddev: 0.0002671847470578937",
            "extra": "mean: 2.15618358483761 msec\nrounds: 277"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 296.26903317927616,
            "unit": "iter/sec",
            "range": "stddev: 0.0003740309064119435",
            "extra": "mean: 3.375310572519023 msec\nrounds: 262"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 422.0814499867042,
            "unit": "iter/sec",
            "range": "stddev: 0.00020605776657671397",
            "extra": "mean: 2.369210966346663 msec\nrounds: 208"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 364.699710222425,
            "unit": "iter/sec",
            "range": "stddev: 0.00039449662915792106",
            "extra": "mean: 2.7419818880308813 msec\nrounds: 259"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 258.9278783621669,
            "unit": "iter/sec",
            "range": "stddev: 0.00009935738469327777",
            "extra": "mean: 3.862079303030023 msec\nrounds: 231"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "c3fc7d5ef27512ceaadf9d7709a8fd9229a78882",
          "message": "feat(version): update version handling in build_pages_site.py and related tests",
          "timestamp": "2026-11-03T04:21:55+03:00",
          "tree_id": "c9c78078544b248a3d3e25df7812a4162eb21de5",
          "url": "https://github.com/stormsia/maily/commit/c3fc7d5ef27512ceaadf9d7709a8fd9229a78882"
        },
        "date": 1793668956639,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60078.34541040084,
            "unit": "iter/sec",
            "range": "stddev: 0.000003663987526578256",
            "extra": "mean: 16.644932432291633 usec\nrounds: 592"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58058.48044841012,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032245342793301816",
            "extra": "mean: 17.22401262100865 usec\nrounds: 16322"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73214.48472550049,
            "unit": "iter/sec",
            "range": "stddev: 0.000002525837931702281",
            "extra": "mean: 13.658499458805883 usec\nrounds: 25868"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48656.11325109863,
            "unit": "iter/sec",
            "range": "stddev: 0.000003210143736277911",
            "extra": "mean: 20.55240201450782 usec\nrounds: 24820"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 468743.4778801073,
            "unit": "iter/sec",
            "range": "stddev: 6.120265106267297e-7",
            "extra": "mean: 2.133363016638654 usec\nrounds: 30219"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4762.691336569472,
            "unit": "iter/sec",
            "range": "stddev: 0.000010513538340436803",
            "extra": "mean: 209.96531778611794 usec\nrounds: 3216"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98001.34827659775,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011533259891088308",
            "extra": "mean: 10.203941247600111 usec\nrounds: 47964"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 101911.18661863307,
            "unit": "iter/sec",
            "range": "stddev: 0.000001650976370833533",
            "extra": "mean: 9.812465472923494 usec\nrounds: 46297"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 215590.8200321458,
            "unit": "iter/sec",
            "range": "stddev: 0.000001172355374109716",
            "extra": "mean: 4.63841642167739 usec\nrounds: 23469"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1215416.4151259302,
            "unit": "iter/sec",
            "range": "stddev: 4.5041664998695437e-7",
            "extra": "mean: 822.763283064915 nsec\nrounds: 37623"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 293.08369445950797,
            "unit": "iter/sec",
            "range": "stddev: 0.0004639755896587541",
            "extra": "mean: 3.4119946585365515 msec\nrounds: 205"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 191.65808020076517,
            "unit": "iter/sec",
            "range": "stddev: 0.0005748355567476422",
            "extra": "mean: 5.21762504848469 msec\nrounds: 165"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 276.54180742190204,
            "unit": "iter/sec",
            "range": "stddev: 0.00047433786909729757",
            "extra": "mean: 3.6160897671228582 msec\nrounds: 146"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 234.7248816774453,
            "unit": "iter/sec",
            "range": "stddev: 0.0006036576013989735",
            "extra": "mean: 4.260306759358311 msec\nrounds: 187"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 194.18506532925002,
            "unit": "iter/sec",
            "range": "stddev: 0.00007534003199563603",
            "extra": "mean: 5.149726619317774 msec\nrounds: 176"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9946740cae7ab1d6be8664679ca6d6e71264c485",
          "message": "Merge pull request #34 from stormsia/release-please--branches--main--components--maily\n\nchore(main): release 0.8.0",
          "timestamp": "2026-11-03T04:33:24+03:00",
          "tree_id": "f16e28b419cc39d044cb7e4ff5a766d5458d5140",
          "url": "https://github.com/stormsia/maily/commit/9946740cae7ab1d6be8664679ca6d6e71264c485"
        },
        "date": 1793669637150,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 116615.12767294177,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018842715450916442",
            "extra": "mean: 8.57521678323412 usec\nrounds: 858"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 120479.75845994327,
            "unit": "iter/sec",
            "range": "stddev: 0.000001092615929089368",
            "extra": "mean: 8.300149442385186 usec\nrounds: 22865"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 141333.1716420919,
            "unit": "iter/sec",
            "range": "stddev: 0.000001189735475289809",
            "extra": "mean: 7.075479792757864 usec\nrounds: 21428"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 93249.4941988139,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016459370785427313",
            "extra": "mean: 10.7239187578641 usec\nrounds: 32557"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 828049.8286042741,
            "unit": "iter/sec",
            "range": "stddev: 2.561711197839266e-7",
            "extra": "mean: 1.2076567924487804 usec\nrounds: 29842"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8596.526440597527,
            "unit": "iter/sec",
            "range": "stddev: 0.000004482376446302865",
            "extra": "mean: 116.32605412314558 usec\nrounds: 4693"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 144506.2572122113,
            "unit": "iter/sec",
            "range": "stddev: 8.07039062326746e-7",
            "extra": "mean: 6.920115566563138 usec\nrounds: 61298"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 187146.5585280577,
            "unit": "iter/sec",
            "range": "stddev: 6.742427640413426e-7",
            "extra": "mean: 5.343405766396053 usec\nrounds: 59899"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 373188.1559214852,
            "unit": "iter/sec",
            "range": "stddev: 7.742245528716691e-7",
            "extra": "mean: 2.6796134446731723 usec\nrounds: 24188"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2171589.58591115,
            "unit": "iter/sec",
            "range": "stddev: 2.206753859109044e-7",
            "extra": "mean: 460.49216964743476 nsec\nrounds: 31097"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 590.6229922244388,
            "unit": "iter/sec",
            "range": "stddev: 0.00029215846412655657",
            "extra": "mean: 1.693127448753293 msec\nrounds: 361"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 404.95293417956407,
            "unit": "iter/sec",
            "range": "stddev: 0.0002630196806423677",
            "extra": "mean: 2.4694227787878686 msec\nrounds: 330"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 558.0488257700397,
            "unit": "iter/sec",
            "range": "stddev: 0.00037737569691631946",
            "extra": "mean: 1.7919578965516525 msec\nrounds: 261"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 485.86880722523915,
            "unit": "iter/sec",
            "range": "stddev: 0.000304798272046681",
            "extra": "mean: 2.0581687589926303 msec\nrounds: 278"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 329.10551704295244,
            "unit": "iter/sec",
            "range": "stddev: 0.0005987937937848293",
            "extra": "mean: 3.0385391560284516 msec\nrounds: 282"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "f808d50c1b77997ef17eff8601695f013cb09856",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-03T07:32:21Z",
          "url": "https://github.com/stormsia/maily/commit/f808d50c1b77997ef17eff8601695f013cb09856"
        },
        "date": 1793697189071,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61032.47206416887,
            "unit": "iter/sec",
            "range": "stddev: 0.0000045876176410816",
            "extra": "mean: 16.384720562336245 usec\nrounds: 569"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59050.27220597839,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032041166037420565",
            "extra": "mean: 16.93472295117985 usec\nrounds: 8688"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74103.49086674523,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023121676397962555",
            "extra": "mean: 13.49464091777033 usec\nrounds: 26150"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48607.92060384983,
            "unit": "iter/sec",
            "range": "stddev: 0.000003460295653363204",
            "extra": "mean: 20.572778830633588 usec\nrounds: 37781"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 466133.457710324,
            "unit": "iter/sec",
            "range": "stddev: 6.194222614055356e-7",
            "extra": "mean: 2.1453083520587883 usec\nrounds: 33812"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4722.385463385311,
            "unit": "iter/sec",
            "range": "stddev: 0.000011685726644853652",
            "extra": "mean: 211.7573857012374 usec\nrounds: 3259"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97004.15807120563,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012178349877341173",
            "extra": "mean: 10.308836444577485 usec\nrounds: 51212"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102692.19665083538,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012915987720913286",
            "extra": "mean: 9.73783824490685 usec\nrounds: 38243"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 216250.21081813914,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010580809011699713",
            "extra": "mean: 4.624272948528934 usec\nrounds: 20546"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1211934.555351939,
            "unit": "iter/sec",
            "range": "stddev: 3.9355184443658846e-7",
            "extra": "mean: 825.1270628302248 nsec\nrounds: 39752"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 292.7762064334286,
            "unit": "iter/sec",
            "range": "stddev: 0.00030296242896833854",
            "extra": "mean: 3.4155781037738793 msec\nrounds: 212"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 197.7419755673546,
            "unit": "iter/sec",
            "range": "stddev: 0.0004819029515952215",
            "extra": "mean: 5.057095222857129 msec\nrounds: 175"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 273.5795900871265,
            "unit": "iter/sec",
            "range": "stddev: 0.0003977873614578637",
            "extra": "mean: 3.6552434327485153 msec\nrounds: 171"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 244.53187109528776,
            "unit": "iter/sec",
            "range": "stddev: 0.0004215245979899949",
            "extra": "mean: 4.08944648205111 msec\nrounds: 195"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 194.4943395554845,
            "unit": "iter/sec",
            "range": "stddev: 0.00017557867255606015",
            "extra": "mean: 5.141537806629711 msec\nrounds: 181"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "5bc28b8d59d8a6537583a708d80230263be54b07",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-04T08:33:28Z",
          "url": "https://github.com/stormsia/maily/commit/5bc28b8d59d8a6537583a708d80230263be54b07"
        },
        "date": 1793782101303,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60962.78990006745,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025238321785465623",
            "extra": "mean: 16.403448753563257 usec\nrounds: 722"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58049.995142227934,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037214082644365485",
            "extra": "mean: 17.226530295995822 usec\nrounds: 15035"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71522.70216390364,
            "unit": "iter/sec",
            "range": "stddev: 0.000002197312046307252",
            "extra": "mean: 13.981574657349622 usec\nrounds: 24954"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47774.824575247534,
            "unit": "iter/sec",
            "range": "stddev: 0.000002937175300583483",
            "extra": "mean: 20.931526361231413 usec\nrounds: 35905"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 469667.75305730675,
            "unit": "iter/sec",
            "range": "stddev: 4.398392720276098e-7",
            "extra": "mean: 2.1291646988546487 usec\nrounds: 28543"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4677.18059928849,
            "unit": "iter/sec",
            "range": "stddev: 0.000013839356106009453",
            "extra": "mean: 213.80401692252883 usec\nrounds: 3191"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98041.89528297145,
            "unit": "iter/sec",
            "range": "stddev: 0.000003093609215634127",
            "extra": "mean: 10.199721222379168 usec\nrounds: 48953"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103241.59598430416,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011324755173145944",
            "extra": "mean: 9.686018415988359 usec\nrounds: 48762"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 208248.05789242854,
            "unit": "iter/sec",
            "range": "stddev: 7.8029592346669e-7",
            "extra": "mean: 4.80196555070182 usec\nrounds: 24732"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1218936.5593317484,
            "unit": "iter/sec",
            "range": "stddev: 3.876140028055017e-7",
            "extra": "mean: 820.3872402910166 nsec\nrounds: 39562"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 295.3217549495535,
            "unit": "iter/sec",
            "range": "stddev: 0.0005500981019504708",
            "extra": "mean: 3.386137266354857 msec\nrounds: 214"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 200.29279905682952,
            "unit": "iter/sec",
            "range": "stddev: 0.0006761320013150112",
            "extra": "mean: 4.992690724324381 msec\nrounds: 185"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 270.8158204274945,
            "unit": "iter/sec",
            "range": "stddev: 0.0003346286807967976",
            "extra": "mean: 3.6925464635760816 msec\nrounds: 151"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 248.53889997957626,
            "unit": "iter/sec",
            "range": "stddev: 0.0002686750591675941",
            "extra": "mean: 4.0235150315792625 msec\nrounds: 190"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 187.67264006158226,
            "unit": "iter/sec",
            "range": "stddev: 0.0005507767104805095",
            "extra": "mean: 5.328427200000295 msec\nrounds: 165"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "f27c3d7c60b61c6d63f26f59875e772118edb172",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-05T03:05:57Z",
          "url": "https://github.com/stormsia/maily/commit/f27c3d7c60b61c6d63f26f59875e772118edb172"
        },
        "date": 1793869915364,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89036.54823210093,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015570645575428149",
            "extra": "mean: 11.231342857016367 usec\nrounds: 805"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 84960.1556594142,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011263224850799157",
            "extra": "mean: 11.77022325628464 usec\nrounds: 18481"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 99287.99699676111,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015997286948854891",
            "extra": "mean: 10.071710883971415 usec\nrounds: 27003"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 66206.03925820722,
            "unit": "iter/sec",
            "range": "stddev: 0.00000321989598080633",
            "extra": "mean: 15.104362248584977 usec\nrounds: 38780"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 575824.483031171,
            "unit": "iter/sec",
            "range": "stddev: 3.628286265661062e-7",
            "extra": "mean: 1.73664029486198 usec\nrounds: 32421"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6014.639869374487,
            "unit": "iter/sec",
            "range": "stddev: 0.000015728938289880728",
            "extra": "mean: 166.26099346227332 usec\nrounds: 3518"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 124959.7622435958,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036663295771623665",
            "extra": "mean: 8.002576045644245 usec\nrounds: 44184"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135899.55454775918,
            "unit": "iter/sec",
            "range": "stddev: 8.254537922985593e-7",
            "extra": "mean: 7.358375848454824 usec\nrounds: 54804"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 271097.8258974487,
            "unit": "iter/sec",
            "range": "stddev: 6.391379252004324e-7",
            "extra": "mean: 3.6887053471918345 usec\nrounds: 26051"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1697354.9512190726,
            "unit": "iter/sec",
            "range": "stddev: 2.7749339276357845e-7",
            "extra": "mean: 589.1519621642963 nsec\nrounds: 35522"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 460.6341083852279,
            "unit": "iter/sec",
            "range": "stddev: 0.0003803395052854217",
            "extra": "mean: 2.1709204372762185 msec\nrounds: 279"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 290.6368889103058,
            "unit": "iter/sec",
            "range": "stddev: 0.00041749210951848065",
            "extra": "mean: 3.4407194618320203 msec\nrounds: 262"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 393.72746194390095,
            "unit": "iter/sec",
            "range": "stddev: 0.0003156202456744895",
            "extra": "mean: 2.5398279181818464 msec\nrounds: 220"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 336.88573268433277,
            "unit": "iter/sec",
            "range": "stddev: 0.00034693758246638146",
            "extra": "mean: 2.9683655405407614 msec\nrounds: 259"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 255.44890151626197,
            "unit": "iter/sec",
            "range": "stddev: 0.0003094006963932765",
            "extra": "mean: 3.914677237069034 msec\nrounds: 232"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "11eaad1ea75db2644651da3e7ada32fa8b6e355b",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-06T07:38:48Z",
          "url": "https://github.com/stormsia/maily/commit/11eaad1ea75db2644651da3e7ada32fa8b6e355b"
        },
        "date": 1793955866218,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 66319.4017000935,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020605545407923405",
            "extra": "mean: 15.078543749869056 usec\nrounds: 640"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 64164.216836214546,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016084656027446255",
            "extra": "mean: 15.585010607276606 usec\nrounds: 15084"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 65822.59398427447,
            "unit": "iter/sec",
            "range": "stddev: 0.000002368411824246518",
            "extra": "mean: 15.19235173622765 usec\nrounds: 27387"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 43028.131560626876,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034749865664789132",
            "extra": "mean: 23.240609427601903 usec\nrounds: 27027"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 479828.5853712924,
            "unit": "iter/sec",
            "range": "stddev: 4.1171126888903685e-7",
            "extra": "mean: 2.084077586220083 usec\nrounds: 31552"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4975.992031584682,
            "unit": "iter/sec",
            "range": "stddev: 0.000004781505551874515",
            "extra": "mean: 200.96495204425284 usec\nrounds: 3253"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 94474.03969278825,
            "unit": "iter/sec",
            "range": "stddev: 0.000001697647168173874",
            "extra": "mean: 10.584918388710923 usec\nrounds: 53522"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 108065.40435098133,
            "unit": "iter/sec",
            "range": "stddev: 8.328943532026738e-7",
            "extra": "mean: 9.253655284092028 usec\nrounds: 45391"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 217360.06079870087,
            "unit": "iter/sec",
            "range": "stddev: 5.860200739785753e-7",
            "extra": "mean: 4.600661208528595 usec\nrounds: 26627"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1227479.2940675414,
            "unit": "iter/sec",
            "range": "stddev: 2.5770931767471924e-7",
            "extra": "mean: 814.6776934104239 nsec\nrounds: 39903"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 338.9393152288262,
            "unit": "iter/sec",
            "range": "stddev: 0.00046448584566252286",
            "extra": "mean: 2.9503806583337067 msec\nrounds: 240"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 221.3097532667937,
            "unit": "iter/sec",
            "range": "stddev: 0.0007406640781304648",
            "extra": "mean: 4.518553679803159 msec\nrounds: 203"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 304.60640930347364,
            "unit": "iter/sec",
            "range": "stddev: 0.0005199822546977118",
            "extra": "mean: 3.282925012269583 msec\nrounds: 163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 283.3682319087984,
            "unit": "iter/sec",
            "range": "stddev: 0.00044158567168413283",
            "extra": "mean: 3.5289770955053577 msec\nrounds: 178"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 205.51198349827402,
            "unit": "iter/sec",
            "range": "stddev: 0.00026170159918780374",
            "extra": "mean: 4.865896299465176 msec\nrounds: 187"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "d729c4a2574d34d7d29382e07b6ab8a6f87a882a",
          "message": "feat(seo): implement Phase 1 & 2 SEO and GEO architecture modernization\n\n- Site Architecture: consolidate API views in navigation, eliminate cyclic backtracking, implement progressive enhancement for tabs, and generate standalone /docs/ Hub-and-Spoke pages\n- On-Page & Technical SEO: add unified get_head_meta() with canonical, OpenGraph, Twitter Cards, physical favicons, CWV image dimensions/picture tags, and updated sitemap.xml/robots.txt\n- GEO & Agent Readiness: eliminate CSR blind spots on API pages with static semantic endpoints, generate llms.txt, llms-full.txt, SKILL.md, ai-catalog.json, add Definition Blocks and visible FAQ\n- Structured Data: build unified Schema.org JSON-LD @graph on all pages with WebSite, SoftwareApplication, SoftwareSourceCode, WebAPI, FAQPage, BreadcrumbList, and Dataset\n- Artifact: add SEO_GEO_MASTER_AUDIT.md with complete audit documentation",
          "timestamp": "2026-11-06T12:57:05+03:00",
          "tree_id": "0fd44959e8718e66a8bb4255778846c18cb41323",
          "url": "https://github.com/stormsia/maily/commit/d729c4a2574d34d7d29382e07b6ab8a6f87a882a"
        },
        "date": 1793959074079,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 66265.99111207125,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022144589246356565",
            "extra": "mean: 15.090697101455355 usec\nrounds: 690"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 63764.772960957926,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013877796281520148",
            "extra": "mean: 15.682640328889477 usec\nrounds: 15934"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 66519.49017021648,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023208124359081783",
            "extra": "mean: 15.033187979058525 usec\nrounds: 24657"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 44119.03504331264,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029874268985993532",
            "extra": "mean: 22.665953573514873 usec\nrounds: 30586"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 491262.65617626556,
            "unit": "iter/sec",
            "range": "stddev: 4.1271566346227437e-7",
            "extra": "mean: 2.0355709668296034 usec\nrounds: 31867"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4873.87607421397,
            "unit": "iter/sec",
            "range": "stddev: 0.000026098313190361486",
            "extra": "mean: 205.1755081116366 usec\nrounds: 1541"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96089.18626867315,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011807602925989829",
            "extra": "mean: 10.406998319289738 usec\nrounds: 52359"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 106889.15324548385,
            "unit": "iter/sec",
            "range": "stddev: 0.000001363541202559602",
            "extra": "mean: 9.355486217608808 usec\nrounds: 46944"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 222284.20406065087,
            "unit": "iter/sec",
            "range": "stddev: 7.306353072241953e-7",
            "extra": "mean: 4.498745217753517 usec\nrounds: 24727"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1238970.8787858437,
            "unit": "iter/sec",
            "range": "stddev: 3.715661691318096e-7",
            "extra": "mean: 807.1214724433004 nsec\nrounds: 38412"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 348.5784305247411,
            "unit": "iter/sec",
            "range": "stddev: 0.000437333641917543",
            "extra": "mean: 2.8687948318965844 msec\nrounds: 232"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 217.84085775203016,
            "unit": "iter/sec",
            "range": "stddev: 0.0004310373832713264",
            "extra": "mean: 4.59050708080808 msec\nrounds: 198"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 300.66916412676693,
            "unit": "iter/sec",
            "range": "stddev: 0.0004627210482277929",
            "extra": "mean: 3.3259147239268745 msec\nrounds: 163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 253.99692739918538,
            "unit": "iter/sec",
            "range": "stddev: 0.00040354195035677347",
            "extra": "mean: 3.93705549999975 msec\nrounds: 194"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 193.3718461858134,
            "unit": "iter/sec",
            "range": "stddev: 0.00046057467561888614",
            "extra": "mean: 5.171383630681622 msec\nrounds: 176"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4513570b8495496f63d89a4182326c42acde7672",
          "message": "Add Gitlytics daily traffic sync and audit workflow\n\nThis workflow syncs and audits daily traffic metrics for the repository, including fetching live stats, syncing data to storage, and generating a summary report.",
          "timestamp": "2026-11-06T13:57:51+03:00",
          "tree_id": "422891482921465fba3d59b4bd223d8140aca195",
          "url": "https://github.com/stormsia/maily/commit/4513570b8495496f63d89a4182326c42acde7672"
        },
        "date": 1793962702210,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60265.42673549312,
            "unit": "iter/sec",
            "range": "stddev: 0.000004052640051840506",
            "extra": "mean: 16.59326174506375 usec\nrounds: 745"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59534.203062409266,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026513760337136934",
            "extra": "mean: 16.79706703979404 usec\nrounds: 15722"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 70062.95994184338,
            "unit": "iter/sec",
            "range": "stddev: 0.000003826231309219403",
            "extra": "mean: 14.272876864324061 usec\nrounds: 25143"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48486.79729194556,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029195631042075357",
            "extra": "mean: 20.624171029050753 usec\nrounds: 32398"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 463520.8263673105,
            "unit": "iter/sec",
            "range": "stddev: 7.664694846699739e-7",
            "extra": "mean: 2.1574003650217093 usec\nrounds: 32323"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4698.768919599977,
            "unit": "iter/sec",
            "range": "stddev: 0.000025721185145666647",
            "extra": "mean: 212.82170226092614 usec\nrounds: 2875"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 99279.20042875202,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013326856512755454",
            "extra": "mean: 10.072603281264866 usec\nrounds: 53577"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 99358.6913635836,
            "unit": "iter/sec",
            "range": "stddev: 0.000006418060250150314",
            "extra": "mean: 10.064544794986244 usec\nrounds: 48242"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 215860.32624408058,
            "unit": "iter/sec",
            "range": "stddev: 7.37075402634087e-7",
            "extra": "mean: 4.632625260045545 usec\nrounds: 24513"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1273880.980781926,
            "unit": "iter/sec",
            "range": "stddev: 3.689755628638662e-7",
            "extra": "mean: 785.0026926268936 nsec\nrounds: 37881"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 302.9617868694929,
            "unit": "iter/sec",
            "range": "stddev: 0.00047891862364530326",
            "extra": "mean: 3.3007463097343384 msec\nrounds: 226"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 202.71680229135467,
            "unit": "iter/sec",
            "range": "stddev: 0.0005266068770612501",
            "extra": "mean: 4.932990204545306 msec\nrounds: 176"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 283.2839974230749,
            "unit": "iter/sec",
            "range": "stddev: 0.0005085550633770751",
            "extra": "mean: 3.530026436708793 msec\nrounds: 158"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 244.51899842567977,
            "unit": "iter/sec",
            "range": "stddev: 0.0005404671202249146",
            "extra": "mean: 4.089661770408178 msec\nrounds: 196"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 196.70962210655514,
            "unit": "iter/sec",
            "range": "stddev: 0.00031453552995502985",
            "extra": "mean: 5.083635407821141 msec\nrounds: 179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8a5fefe4f87911c2e0c8a649311f18f9bb19963",
          "message": "Remove GITLYTICS_TOKEN_PUB_REPS from workflow\n\nRemoved token from checkout step for security reasons.",
          "timestamp": "2026-11-06T14:09:24+03:00",
          "tree_id": "2fb50b791e517e1e08b19308ef463899bac1c0da",
          "url": "https://github.com/stormsia/maily/commit/c8a5fefe4f87911c2e0c8a649311f18f9bb19963"
        },
        "date": 1793963395778,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 87491.24568010437,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015790645417570726",
            "extra": "mean: 11.429714964355588 usec\nrounds: 842"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85701.10486892167,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013912825585149145",
            "extra": "mean: 11.668461002101225 usec\nrounds: 14629"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 97226.8103345506,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019251626783407547",
            "extra": "mean: 10.285228905063024 usec\nrounds: 21581"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 65496.25867461165,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022116349647285922",
            "extra": "mean: 15.268047675334323 usec\nrounds: 37231"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 566206.0478965186,
            "unit": "iter/sec",
            "range": "stddev: 3.9332772306479044e-7",
            "extra": "mean: 1.7661415022235205 usec\nrounds: 32685"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5968.965583112898,
            "unit": "iter/sec",
            "range": "stddev: 0.000004832517403193977",
            "extra": "mean: 167.5332159443423 usec\nrounds: 3876"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128720.68479081687,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010186702452157328",
            "extra": "mean: 7.768759167379301 usec\nrounds: 57023"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 133972.25538539025,
            "unit": "iter/sec",
            "range": "stddev: 0.000001046288450015172",
            "extra": "mean: 7.4642320316498205 usec\nrounds: 55876"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 269924.85300244973,
            "unit": "iter/sec",
            "range": "stddev: 7.164148384833512e-7",
            "extra": "mean: 3.704734813696182 usec\nrounds: 25039"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1687696.9680486957,
            "unit": "iter/sec",
            "range": "stddev: 4.4928661325083474e-7",
            "extra": "mean: 592.5234321871145 nsec\nrounds: 36723"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 475.5753341578835,
            "unit": "iter/sec",
            "range": "stddev: 0.00029857461943702047",
            "extra": "mean: 2.1027162852563244 msec\nrounds: 312"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 290.54614528339147,
            "unit": "iter/sec",
            "range": "stddev: 0.0003802782176878523",
            "extra": "mean: 3.4417940703519743 msec\nrounds: 199"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 396.21021757217994,
            "unit": "iter/sec",
            "range": "stddev: 0.00027138828277443837",
            "extra": "mean: 2.523912699999525 msec\nrounds: 210"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 352.5592418463223,
            "unit": "iter/sec",
            "range": "stddev: 0.00026829589064246206",
            "extra": "mean: 2.836402741176451 msec\nrounds: 255"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 261.41312412010467,
            "unit": "iter/sec",
            "range": "stddev: 0.00011433452423770507",
            "extra": "mean: 3.8253626452991556 msec\nrounds: 234"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "8bcd916e35ab9ce9b3177c4b77d8a58fa8159c67",
          "message": "feat(seo): add clarity tracking, harden schema entity graph, and unify agent discovery",
          "timestamp": "2026-11-06T14:19:17+03:00",
          "tree_id": "86ad77eeb3623f484176b4af88a7f5ea464035e2",
          "url": "https://github.com/stormsia/maily/commit/8bcd916e35ab9ce9b3177c4b77d8a58fa8159c67"
        },
        "date": 1793964016268,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 87775.80822452082,
            "unit": "iter/sec",
            "range": "stddev: 0.000001839808346274743",
            "extra": "mean: 11.392660691224973 usec\nrounds: 781"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85103.0344231326,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012460604238166752",
            "extra": "mean: 11.750462328146801 usec\nrounds: 15489"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 98459.75657050539,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015785454497889765",
            "extra": "mean: 10.156433804342353 usec\nrounds: 27955"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 66302.62518014011,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019920562546218347",
            "extra": "mean: 15.08235906622192 usec\nrounds: 35726"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 582323.5219352697,
            "unit": "iter/sec",
            "range": "stddev: 3.6343533233359316e-7",
            "extra": "mean: 1.717258469444342 usec\nrounds: 32263"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6093.439177279461,
            "unit": "iter/sec",
            "range": "stddev: 0.000004370758049700271",
            "extra": "mean: 164.11093487708698 usec\nrounds: 3455"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 129742.49932546055,
            "unit": "iter/sec",
            "range": "stddev: 7.610036706680393e-7",
            "extra": "mean: 7.707574659028947 usec\nrounds: 56383"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 131951.69479113133,
            "unit": "iter/sec",
            "range": "stddev: 8.306531029604249e-7",
            "extra": "mean: 7.5785309281772975 usec\nrounds: 52832"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 273322.5855098978,
            "unit": "iter/sec",
            "range": "stddev: 6.313434500605886e-7",
            "extra": "mean: 3.658680449456626 usec\nrounds: 25273"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1511674.3900869454,
            "unit": "iter/sec",
            "range": "stddev: 0.00000494460605121241",
            "extra": "mean: 661.5181196146904 nsec\nrounds: 32589"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 449.21167436269786,
            "unit": "iter/sec",
            "range": "stddev: 0.00035429805455128007",
            "extra": "mean: 2.226122020133854 msec\nrounds: 298"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 286.2972360470481,
            "unit": "iter/sec",
            "range": "stddev: 0.0003844820845708048",
            "extra": "mean: 3.4928733990141168 msec\nrounds: 203"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 396.04510326750517,
            "unit": "iter/sec",
            "range": "stddev: 0.00023750156629177442",
            "extra": "mean: 2.5249649389669613 msec\nrounds: 213"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 354.45973193002135,
            "unit": "iter/sec",
            "range": "stddev: 0.0004015848918298631",
            "extra": "mean: 2.821194933921079 msec\nrounds: 227"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 246.9176762886919,
            "unit": "iter/sec",
            "range": "stddev: 0.0006746804686449308",
            "extra": "mean: 4.049932815789248 msec\nrounds: 190"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "15bf115c0c6dfdd1ac9a9dad463e2b6369e0ec18",
          "message": "Refactor code structure for improved readability and maintainability",
          "timestamp": "2026-11-06T14:24:36+03:00",
          "tree_id": "184da8c20b9dd7b67fc3b8a33c5d494265817906",
          "url": "https://github.com/stormsia/maily/commit/15bf115c0c6dfdd1ac9a9dad463e2b6369e0ec18"
        },
        "date": 1793964322002,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 59431.20095577198,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032891065863304457",
            "extra": "mean: 16.826178571491237 usec\nrounds: 728"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57647.56286647252,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029052933975110023",
            "extra": "mean: 17.346787102106514 usec\nrounds: 14514"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 70551.48154216104,
            "unit": "iter/sec",
            "range": "stddev: 0.00000237367661870634",
            "extra": "mean: 14.174046783162272 usec\nrounds: 25522"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47215.6036403206,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031674368972936196",
            "extra": "mean: 21.17943906039639 usec\nrounds: 32524"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 460710.75106123765,
            "unit": "iter/sec",
            "range": "stddev: 6.846843652202769e-7",
            "extra": "mean: 2.1705592884397005 usec\nrounds: 27265"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4622.580210041521,
            "unit": "iter/sec",
            "range": "stddev: 0.00001326957941411415",
            "extra": "mean: 216.32939928824248 usec\nrounds: 2810"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 99599.02752219856,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031834960687422137",
            "extra": "mean: 10.040258673982743 usec\nrounds: 48219"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102746.75782021802,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015231366163968323",
            "extra": "mean: 9.732667202499549 usec\nrounds: 45412"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 212958.4516759409,
            "unit": "iter/sec",
            "range": "stddev: 9.912649393751383e-7",
            "extra": "mean: 4.6957516460614634 usec\nrounds: 23845"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1224223.4609915353,
            "unit": "iter/sec",
            "range": "stddev: 3.9398326799854997e-7",
            "extra": "mean: 816.8443359107578 nsec\nrounds: 36643"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 269.73917231112824,
            "unit": "iter/sec",
            "range": "stddev: 0.0006047128861682079",
            "extra": "mean: 3.7072850466322294 msec\nrounds: 193"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 178.88746118474012,
            "unit": "iter/sec",
            "range": "stddev: 0.0007016858038792024",
            "extra": "mean: 5.590106726190737 msec\nrounds: 168"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 244.20375913479097,
            "unit": "iter/sec",
            "range": "stddev: 0.0006648872014017767",
            "extra": "mean: 4.094941058823091 msec\nrounds: 153"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 206.35186492641444,
            "unit": "iter/sec",
            "range": "stddev: 0.0006204635074142964",
            "extra": "mean: 4.846091409721944 msec\nrounds: 144"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 186.67261358505877,
            "unit": "iter/sec",
            "range": "stddev: 0.00029578390844001563",
            "extra": "mean: 5.356972192090419 msec\nrounds: 177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "502dc1f566284a612e4b79bcb8305ccd32425374",
          "message": "feat(seo): implement comprehensive technical SEO & GEO optimizations and resolve mypy CI",
          "timestamp": "2026-11-06T15:27:14+03:00",
          "tree_id": "6a53f7f8e01e8c8b1464e164432b8a437415ed5b",
          "url": "https://github.com/stormsia/maily/commit/502dc1f566284a612e4b79bcb8305ccd32425374"
        },
        "date": 1793968080297,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 85551.825951545,
            "unit": "iter/sec",
            "range": "stddev: 0.000003514596612269139",
            "extra": "mean: 11.688821236455922 usec\nrounds: 744"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 87403.17881926366,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010690868858602245",
            "extra": "mean: 11.441231469027532 usec\nrounds: 16378"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 99042.19689743064,
            "unit": "iter/sec",
            "range": "stddev: 0.000004482829094453131",
            "extra": "mean: 10.096706568773033 usec\nrounds: 32137"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 67118.66726493613,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020863154260819196",
            "extra": "mean: 14.898984749692966 usec\nrounds: 45245"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 555041.5854106678,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016899186913329918",
            "extra": "mean: 1.8016668053081346 usec\nrounds: 28851"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6061.151986228966,
            "unit": "iter/sec",
            "range": "stddev: 0.000011576879196558258",
            "extra": "mean: 164.98513851360534 usec\nrounds: 3848"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 129513.62308952883,
            "unit": "iter/sec",
            "range": "stddev: 7.519418042905253e-7",
            "extra": "mean: 7.721195470755462 usec\nrounds: 58597"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 136620.8117179026,
            "unit": "iter/sec",
            "range": "stddev: 8.305298797238481e-7",
            "extra": "mean: 7.31952904850851 usec\nrounds: 53600"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 271698.69576290617,
            "unit": "iter/sec",
            "range": "stddev: 8.121450827246455e-7",
            "extra": "mean: 3.6805476639925985 usec\nrounds: 25963"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1716500.6313261108,
            "unit": "iter/sec",
            "range": "stddev: 3.153249557057859e-7",
            "extra": "mean: 582.5806188183185 nsec\nrounds: 34291"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 469.5367180829377,
            "unit": "iter/sec",
            "range": "stddev: 0.00032469898272150785",
            "extra": "mean: 2.1297588910253507 msec\nrounds: 312"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 301.54514566434875,
            "unit": "iter/sec",
            "range": "stddev: 0.0003542650553472894",
            "extra": "mean: 3.3162530200804636 msec\nrounds: 249"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 402.6006305573868,
            "unit": "iter/sec",
            "range": "stddev: 0.0005353596803558103",
            "extra": "mean: 2.483851052631324 msec\nrounds: 228"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 337.681139459212,
            "unit": "iter/sec",
            "range": "stddev: 0.0006755506087413755",
            "extra": "mean: 2.9613735656112605 msec\nrounds: 221"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 263.4596630366826,
            "unit": "iter/sec",
            "range": "stddev: 0.00007993936893776225",
            "extra": "mean: 3.7956474568965257 msec\nrounds: 232"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "38884d0f000dce37f67a1af9b75414c77bc836a4",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-07T08:15:53Z",
          "url": "https://github.com/stormsia/maily/commit/38884d0f000dce37f67a1af9b75414c77bc836a4"
        },
        "date": 1794040292975,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 120031.02689245918,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012551887960741987",
            "extra": "mean: 8.331179244979234 usec\nrounds: 848"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 119768.18960270776,
            "unit": "iter/sec",
            "range": "stddev: 7.220523544832904e-7",
            "extra": "mean: 8.34946243503535 usec\nrounds: 22907"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 130465.31221326505,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012325930339594375",
            "extra": "mean: 7.664872624267748 usec\nrounds: 30359"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 87702.40364921892,
            "unit": "iter/sec",
            "range": "stddev: 0.000001501953875332211",
            "extra": "mean: 11.402196044702203 usec\nrounds: 44143"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 791061.4732310744,
            "unit": "iter/sec",
            "range": "stddev: 2.357150058373554e-7",
            "extra": "mean: 1.2641242606791612 usec\nrounds: 20457"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8370.637623022638,
            "unit": "iter/sec",
            "range": "stddev: 0.0000039433028526627395",
            "extra": "mean: 119.46521221389345 usec\nrounds: 4241"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 141732.53664026203,
            "unit": "iter/sec",
            "range": "stddev: 9.807439259470726e-7",
            "extra": "mean: 7.055542952273173 usec\nrounds: 63396"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 185000.08977429115,
            "unit": "iter/sec",
            "range": "stddev: 5.601270686673726e-7",
            "extra": "mean: 5.405402782344848 usec\nrounds: 55350"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 371411.2323234298,
            "unit": "iter/sec",
            "range": "stddev: 5.103015204734632e-7",
            "extra": "mean: 2.6924333810378327 usec\nrounds: 21683"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2147937.7383488077,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014459548821713063",
            "extra": "mean: 465.5628429754829 nsec\nrounds: 28619"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 576.661720174023,
            "unit": "iter/sec",
            "range": "stddev: 0.00040507019452045074",
            "extra": "mean: 1.73411892105171 msec\nrounds: 342"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 382.2021460615954,
            "unit": "iter/sec",
            "range": "stddev: 0.0002734535777548579",
            "extra": "mean: 2.6164164966222896 msec\nrounds: 296"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 525.5352132130334,
            "unit": "iter/sec",
            "range": "stddev: 0.00032655994527435036",
            "extra": "mean: 1.9028220656921713 msec\nrounds: 274"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 467.33300878509795,
            "unit": "iter/sec",
            "range": "stddev: 0.00038119633366488477",
            "extra": "mean: 2.1398017713314315 msec\nrounds: 293"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 336.2443507944551,
            "unit": "iter/sec",
            "range": "stddev: 0.00015925923449030497",
            "extra": "mean: 2.9740276606499663 msec\nrounds: 277"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "c7957a87ed8793611f23022ab9af584928aeb21d",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-08T04:07:26Z",
          "url": "https://github.com/stormsia/maily/commit/c7957a87ed8793611f23022ab9af584928aeb21d"
        },
        "date": 1794127508880,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 87840.37323333566,
            "unit": "iter/sec",
            "range": "stddev: 0.000002289226765453527",
            "extra": "mean: 11.38428678284005 usec\nrounds: 802"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 87256.52569321916,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011701072345214536",
            "extra": "mean: 11.460460888803318 usec\nrounds: 19419"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 99357.60099596319,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015684871438080088",
            "extra": "mean: 10.064655245053967 usec\nrounds: 29914"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 67380.05625063629,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019633822837032545",
            "extra": "mean: 14.841186779070945 usec\nrounds: 35459"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 577198.5495599299,
            "unit": "iter/sec",
            "range": "stddev: 3.7415134228509837e-7",
            "extra": "mean: 1.7325060860988375 usec\nrounds: 32451"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6014.028224941787,
            "unit": "iter/sec",
            "range": "stddev: 0.000005450938508749199",
            "extra": "mean: 166.27790269635452 usec\nrounds: 3412"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 129406.55052673916,
            "unit": "iter/sec",
            "range": "stddev: 8.303016520474484e-7",
            "extra": "mean: 7.7275840823326085 usec\nrounds: 58187"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 134621.11812258794,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010669363688754671",
            "extra": "mean: 7.428255046057377 usec\nrounds: 52665"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 271063.022219731,
            "unit": "iter/sec",
            "range": "stddev: 6.040499527508412e-7",
            "extra": "mean: 3.6891789658766996 usec\nrounds: 26167"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1678172.571682868,
            "unit": "iter/sec",
            "range": "stddev: 3.401152206982754e-7",
            "extra": "mean: 595.886273482114 nsec\nrounds: 34539"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 455.8738646677809,
            "unit": "iter/sec",
            "range": "stddev: 0.0004468259392818569",
            "extra": "mean: 2.193589230496362 msec\nrounds: 282"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 302.56855790445053,
            "unit": "iter/sec",
            "range": "stddev: 0.00019817665172001714",
            "extra": "mean: 3.305036078189574 msec\nrounds: 243"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 431.5817868010154,
            "unit": "iter/sec",
            "range": "stddev: 0.0002649474515809559",
            "extra": "mean: 2.317057926406563 msec\nrounds: 231"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 347.66089311194247,
            "unit": "iter/sec",
            "range": "stddev: 0.00039139193633946673",
            "extra": "mean: 2.8763660791667256 msec\nrounds: 240"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 263.0644980399228,
            "unit": "iter/sec",
            "range": "stddev: 0.00009234707746667705",
            "extra": "mean: 3.8013491271187783 msec\nrounds: 236"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "f4d539598e705d4323ee17ac1c4075b17a47a20c",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-09T09:01:44Z",
          "url": "https://github.com/stormsia/maily/commit/f4d539598e705d4323ee17ac1c4075b17a47a20c"
        },
        "date": 1794216320829,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 56374.306524654145,
            "unit": "iter/sec",
            "range": "stddev: 0.000004379564157412099",
            "extra": "mean: 17.738577406050585 usec\nrounds: 717"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57249.48346374285,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027348280997651977",
            "extra": "mean: 17.46740650740226 usec\nrounds: 14814"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71015.45241869349,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022415256629200986",
            "extra": "mean: 14.081442361363719 usec\nrounds: 26137"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 46832.020795624725,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027992619245867736",
            "extra": "mean: 21.352911597900228 usec\nrounds: 28212"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 462987.56815098994,
            "unit": "iter/sec",
            "range": "stddev: 6.27154895360577e-7",
            "extra": "mean: 2.1598852081356084 usec\nrounds: 29462"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4637.35521619365,
            "unit": "iter/sec",
            "range": "stddev: 0.00000856357843731529",
            "extra": "mean: 215.64015551536764 usec\nrounds: 2765"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98833.08563100355,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010100303372918243",
            "extra": "mean: 10.118069203399473 usec\nrounds: 50590"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 100841.83063817538,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018276987542300307",
            "extra": "mean: 9.91651969893368 usec\nrounds: 36804"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 201297.20122797549,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013511080080264794",
            "extra": "mean: 4.96777895519505 usec\nrounds: 20100"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1208913.9329822008,
            "unit": "iter/sec",
            "range": "stddev: 4.0142288359906075e-7",
            "extra": "mean: 827.1887457969461 nsec\nrounds: 20970"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 283.3526032671945,
            "unit": "iter/sec",
            "range": "stddev: 0.0006215790463863621",
            "extra": "mean: 3.529171740331691 msec\nrounds: 181"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 187.8051103723981,
            "unit": "iter/sec",
            "range": "stddev: 0.0007429599412513293",
            "extra": "mean: 5.324668737805395 msec\nrounds: 164"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 273.1709622451438,
            "unit": "iter/sec",
            "range": "stddev: 0.00044061980065997365",
            "extra": "mean: 3.66071119631888 msec\nrounds: 163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 230.62874325100964,
            "unit": "iter/sec",
            "range": "stddev: 0.0008233222997817823",
            "extra": "mean: 4.335972983695397 msec\nrounds: 184"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 195.44302130850542,
            "unit": "iter/sec",
            "range": "stddev: 0.0002349673123094214",
            "extra": "mean: 5.116580747191311 msec\nrounds: 178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "3159a1aa90607ea7a6c9e9a42e67a22d92227bfd",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-10T03:08:56Z",
          "url": "https://github.com/stormsia/maily/commit/3159a1aa90607ea7a6c9e9a42e67a22d92227bfd"
        },
        "date": 1794302911876,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 121175.48260314437,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013520492733937907",
            "extra": "mean: 8.252494469323048 usec\nrounds: 904"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 120000.52767516844,
            "unit": "iter/sec",
            "range": "stddev: 8.375969575200069e-7",
            "extra": "mean: 8.333296689385548 usec\nrounds: 24497"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 138532.24692408257,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010950435414188309",
            "extra": "mean: 7.218535916392178 usec\nrounds: 39049"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 94939.59164033923,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013919425085984269",
            "extra": "mean: 10.53301349544784 usec\nrounds: 51128"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 877180.6947594768,
            "unit": "iter/sec",
            "range": "stddev: 2.350375486831163e-7",
            "extra": "mean: 1.1400159693142817 usec\nrounds: 28993"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8966.937778839985,
            "unit": "iter/sec",
            "range": "stddev: 0.000002772101974853853",
            "extra": "mean: 111.5207916753679 usec\nrounds: 4949"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 156590.64248245166,
            "unit": "iter/sec",
            "range": "stddev: 5.455961980028449e-7",
            "extra": "mean: 6.38607763622954 usec\nrounds: 29664"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 199692.1289817918,
            "unit": "iter/sec",
            "range": "stddev: 5.125075229718163e-7",
            "extra": "mean: 5.007708641792193 usec\nrounds: 63760"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 390357.52067526866,
            "unit": "iter/sec",
            "range": "stddev: 3.9365003159711936e-7",
            "extra": "mean: 2.5617541536541366 usec\nrounds: 17515"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2346918.4717077985,
            "unit": "iter/sec",
            "range": "stddev: 2.3727109600799836e-7",
            "extra": "mean: 426.0906427108749 nsec\nrounds: 30714"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 674.7689660745061,
            "unit": "iter/sec",
            "range": "stddev: 0.0002833240407771306",
            "extra": "mean: 1.4819887254411501 msec\nrounds: 397"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 426.74755150285176,
            "unit": "iter/sec",
            "range": "stddev: 0.0003422277676141869",
            "extra": "mean: 2.3433057705389495 msec\nrounds: 353"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 572.1551559964767,
            "unit": "iter/sec",
            "range": "stddev: 0.00021303265017610725",
            "extra": "mean: 1.7477776605165434 msec\nrounds: 271"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 467.6181518856144,
            "unit": "iter/sec",
            "range": "stddev: 0.0008648264233054556",
            "extra": "mean: 2.138496968023203 msec\nrounds: 344"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 363.73876175675616,
            "unit": "iter/sec",
            "range": "stddev: 0.00007172092009392597",
            "extra": "mean: 2.7492258322161782 msec\nrounds: 298"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "7d4ac0e4d0d91b7f877c1b10f20b589df1cfb54f",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-11T07:38:40Z",
          "url": "https://github.com/stormsia/maily/commit/7d4ac0e4d0d91b7f877c1b10f20b589df1cfb54f"
        },
        "date": 1794387641311,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 57840.89143428093,
            "unit": "iter/sec",
            "range": "stddev: 0.000003340225327328456",
            "extra": "mean: 17.288806849323965 usec\nrounds: 730"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 56375.63493430054,
            "unit": "iter/sec",
            "range": "stddev: 0.000002993373695940616",
            "extra": "mean: 17.73815942233533 usec\nrounds: 14057"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 70549.62263028692,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028260038119751036",
            "extra": "mean: 14.174420255094327 usec\nrounds: 28773"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47484.59189046692,
            "unit": "iter/sec",
            "range": "stddev: 0.000002964112948864164",
            "extra": "mean: 21.059462873908817 usec\nrounds: 30989"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 457761.22917711455,
            "unit": "iter/sec",
            "range": "stddev: 4.992864934404515e-7",
            "extra": "mean: 2.1845449904039063 usec\nrounds: 31340"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4711.265195401953,
            "unit": "iter/sec",
            "range": "stddev: 0.000009097326472352837",
            "extra": "mean: 212.25720873789246 usec\nrounds: 2884"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98658.6071185886,
            "unit": "iter/sec",
            "range": "stddev: 0.000001108644895561224",
            "extra": "mean: 10.135963087315742 usec\nrounds: 51825"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102775.6536980346,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012243554220699293",
            "extra": "mean: 9.729930815503275 usec\nrounds: 47554"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 212341.75489063308,
            "unit": "iter/sec",
            "range": "stddev: 9.232531745104652e-7",
            "extra": "mean: 4.709389354510381 usec\nrounds: 24461"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1225887.548808783,
            "unit": "iter/sec",
            "range": "stddev: 3.8561294941675935e-7",
            "extra": "mean: 815.7355060598486 nsec\nrounds: 39551"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 295.5818430591293,
            "unit": "iter/sec",
            "range": "stddev: 0.0004977084730197225",
            "extra": "mean: 3.3831577394960495 msec\nrounds: 119"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 194.83613503492583,
            "unit": "iter/sec",
            "range": "stddev: 0.00044477179009588043",
            "extra": "mean: 5.132518153374078 msec\nrounds: 163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 269.6351314890717,
            "unit": "iter/sec",
            "range": "stddev: 0.0005671413720372355",
            "extra": "mean: 3.708715531531283 msec\nrounds: 111"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 235.91241410280654,
            "unit": "iter/sec",
            "range": "stddev: 0.000526261700539975",
            "extra": "mean: 4.2388612901236185 msec\nrounds: 162"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 192.3805473964926,
            "unit": "iter/sec",
            "range": "stddev: 0.0003841842738343416",
            "extra": "mean: 5.19803074444434 msec\nrounds: 180"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "7694b9a06df32c2bc412ad6007f4c4ee0b9eae27",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-12T03:34:56Z",
          "url": "https://github.com/stormsia/maily/commit/7694b9a06df32c2bc412ad6007f4c4ee0b9eae27"
        },
        "date": 1794475829221,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 58413.21621479263,
            "unit": "iter/sec",
            "range": "stddev: 0.00000390183425171565",
            "extra": "mean: 17.119413461550828 usec\nrounds: 728"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58464.48221633307,
            "unit": "iter/sec",
            "range": "stddev: 0.000003189021255219503",
            "extra": "mean: 17.104401887965963 usec\nrounds: 16420"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73273.08587087507,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023487395501409736",
            "extra": "mean: 13.647575888399762 usec\nrounds: 22935"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48792.728080625326,
            "unit": "iter/sec",
            "range": "stddev: 0.000002779552179145766",
            "extra": "mean: 20.49485731454891 usec\nrounds: 32449"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 460952.21814323845,
            "unit": "iter/sec",
            "range": "stddev: 4.920481360388351e-7",
            "extra": "mean: 2.16942225384683 usec\nrounds: 29487"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4812.345588271879,
            "unit": "iter/sec",
            "range": "stddev: 0.000025162130169309794",
            "extra": "mean: 207.79887513421525 usec\nrounds: 2795"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 99048.82474780011,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010937852769657528",
            "extra": "mean: 10.0960309478302 usec\nrounds: 49535"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 98287.28800010707,
            "unit": "iter/sec",
            "range": "stddev: 0.00000491520050463484",
            "extra": "mean: 10.174255698243607 usec\nrounds: 44619"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 217344.59486423264,
            "unit": "iter/sec",
            "range": "stddev: 9.40027865092436e-7",
            "extra": "mean: 4.600988585083812 usec\nrounds: 19273"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1248995.812701885,
            "unit": "iter/sec",
            "range": "stddev: 3.958775797049296e-7",
            "extra": "mean: 800.6431965826645 nsec\nrounds: 28831"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 291.6096146942552,
            "unit": "iter/sec",
            "range": "stddev: 0.0005328769617838016",
            "extra": "mean: 3.4292422115384396 msec\nrounds: 208"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 192.67432373627366,
            "unit": "iter/sec",
            "range": "stddev: 0.0006133380575912907",
            "extra": "mean: 5.190105150537689 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 279.08340596142284,
            "unit": "iter/sec",
            "range": "stddev: 0.0005029474806657417",
            "extra": "mean: 3.5831582195117258 msec\nrounds: 164"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 241.64484120066606,
            "unit": "iter/sec",
            "range": "stddev: 0.0006403420733142977",
            "extra": "mean: 4.138304774193721 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 193.85238760579432,
            "unit": "iter/sec",
            "range": "stddev: 0.00044650461010072224",
            "extra": "mean: 5.158564268156115 msec\nrounds: 179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "ee759c79aef8be3c7394f8c2e069854f4ae859d7",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-13T09:02:16Z",
          "url": "https://github.com/stormsia/maily/commit/ee759c79aef8be3c7394f8c2e069854f4ae859d7"
        },
        "date": 1794561431176,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89061.58846799389,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017229587736951054",
            "extra": "mean: 11.228185093053561 usec\nrounds: 805"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 87351.10569442961,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011872805069519999",
            "extra": "mean: 11.448051997168594 usec\nrounds: 18251"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 100027.91888233562,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015576257316296402",
            "extra": "mean: 9.997208891012871 usec\nrounds: 31155"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 67725.21956319116,
            "unit": "iter/sec",
            "range": "stddev: 0.000001978298521839342",
            "extra": "mean: 14.765548291311893 usec\nrounds: 37398"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 573632.2244420595,
            "unit": "iter/sec",
            "range": "stddev: 4.034346055753959e-7",
            "extra": "mean: 1.7432772382560011 usec\nrounds: 30894"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6049.169257694575,
            "unit": "iter/sec",
            "range": "stddev: 0.000004549056265172416",
            "extra": "mean: 165.31195564217265 usec\nrounds: 3855"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 129717.14041138858,
            "unit": "iter/sec",
            "range": "stddev: 7.873957897681655e-7",
            "extra": "mean: 7.709081443119791 usec\nrounds: 59649"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135750.92229198167,
            "unit": "iter/sec",
            "range": "stddev: 8.576625227544835e-7",
            "extra": "mean: 7.366432456710214 usec\nrounds: 52359"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 266658.53357733367,
            "unit": "iter/sec",
            "range": "stddev: 0.000001088337053578924",
            "extra": "mean: 3.7501143750570796 usec\nrounds: 25259"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1680200.4270765423,
            "unit": "iter/sec",
            "range": "stddev: 3.3545512655361524e-7",
            "extra": "mean: 595.1670907142583 nsec\nrounds: 34586"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 451.3097905462553,
            "unit": "iter/sec",
            "range": "stddev: 0.0004632079065576233",
            "extra": "mean: 2.2157728924728675 msec\nrounds: 279"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 296.4440840416213,
            "unit": "iter/sec",
            "range": "stddev: 0.0003711286956154313",
            "extra": "mean: 3.373317444444593 msec\nrounds: 243"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 384.26340949308866,
            "unit": "iter/sec",
            "range": "stddev: 0.00043336140080784395",
            "extra": "mean: 2.6023815312500784 msec\nrounds: 224"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 345.0979744676055,
            "unit": "iter/sec",
            "range": "stddev: 0.0003833326092143259",
            "extra": "mean: 2.897727816405571 msec\nrounds: 256"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 259.42132029368753,
            "unit": "iter/sec",
            "range": "stddev: 0.00018950150362926217",
            "extra": "mean: 3.8547332920359545 msec\nrounds: 226"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "48f98d6d5820301d93b9e442f35abaf3d9c23227",
          "message": "feat(telemetry): add opt-out anonymous usage telemetry\n\nReport anonymous installation statistics to PostHog: a daily install\nsnapshot plus one-time setup and lifetime events (first mailbox, first\nAPI key, Gmail connected, first message received).\n\n- src/maily/telemetry: privacy filters, snapshot builder, repository,\n  retrying worker, geo lookup, retention pruning\n- migration 011: telemetry_state, telemetry_reports, telemetry_events\n- MAILY_TELEMETRY_ENABLED=false opts out; forks can point\n  telemetry_posthog_api_key at their own project\n- telemetry failures are swallowed and never block startup or requests\n- root retention sweep prunes sent and unsent telemetry rows\n- tests opt out globally in conftest so the suite never phones home",
          "timestamp": "2026-11-13T22:30:14+03:00",
          "tree_id": "143797397a813843773f4104c3d4343cf21cf4e4",
          "url": "https://github.com/stormsia/maily/commit/48f98d6d5820301d93b9e442f35abaf3d9c23227"
        },
        "date": 1794598263904,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 101828.22650059739,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023840149611791897",
            "extra": "mean: 9.82045975232745 usec\nrounds: 646"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 101311.49474093004,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015247867674245066",
            "extra": "mean: 9.870548278427464 usec\nrounds: 20185"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 115211.46164554449,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014747688114224658",
            "extra": "mean: 8.679691983047352 usec\nrounds: 26768"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 76117.87043471748,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019471629937994035",
            "extra": "mean: 13.13751940626939 usec\nrounds: 36921"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 742258.4174462182,
            "unit": "iter/sec",
            "range": "stddev: 3.8597124960565205e-7",
            "extra": "mean: 1.3472396897034273 usec\nrounds: 27327"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7447.822570500047,
            "unit": "iter/sec",
            "range": "stddev: 0.00000459539040679862",
            "extra": "mean: 134.2674305858041 usec\nrounds: 3688"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 118390.10967983311,
            "unit": "iter/sec",
            "range": "stddev: 0.000001208670644787634",
            "extra": "mean: 8.446651521012507 usec\nrounds: 56342"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 152250.02474261427,
            "unit": "iter/sec",
            "range": "stddev: 0.000001057186313338424",
            "extra": "mean: 6.568143431769856 usec\nrounds: 45492"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 315408.9213148523,
            "unit": "iter/sec",
            "range": "stddev: 0.000006583265714275707",
            "extra": "mean: 3.170487365516731 usec\nrounds: 22320"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2052777.819220019,
            "unit": "iter/sec",
            "range": "stddev: 2.9069641980660513e-7",
            "extra": "mean: 487.1447804224442 nsec\nrounds: 26889"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 477.25221298361225,
            "unit": "iter/sec",
            "range": "stddev: 0.00033999542149625343",
            "extra": "mean: 2.0953281573035634 msec\nrounds: 267"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 310.8294223556449,
            "unit": "iter/sec",
            "range": "stddev: 0.00032187391196118964",
            "extra": "mean: 3.217198656489538 msec\nrounds: 262"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 433.1314322191315,
            "unit": "iter/sec",
            "range": "stddev: 0.000248156363194096",
            "extra": "mean: 2.308768021929372 msec\nrounds: 228"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 364.1670042294948,
            "unit": "iter/sec",
            "range": "stddev: 0.0003717115077061319",
            "extra": "mean: 2.7459928779538982 msec\nrounds: 254"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 269.04408917793535,
            "unit": "iter/sec",
            "range": "stddev: 0.00016194052637710766",
            "extra": "mean: 3.716862924048998 msec\nrounds: 237"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "2eb60537234347f4eac7e1e69a03177b3983a01c",
          "message": "fix(telemetry): silence CI secret scan and dead code checks\n\n- allowlist PostHog phc_ project tokens in .gitleaks.toml: they are public\n  client-side ingest keys that can only write events\n- drop the unused `previous` argument from GeoResolver.resolve so Vulture\n  no longer reports dead code",
          "timestamp": "2026-11-13T22:44:15+03:00",
          "tree_id": "146950cfeccccb48301cc07382d25415e70f111d",
          "url": "https://github.com/stormsia/maily/commit/2eb60537234347f4eac7e1e69a03177b3983a01c"
        },
        "date": 1794599092154,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 126172.35718137522,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013361778871890475",
            "extra": "mean: 7.925666305516354 usec\nrounds: 923"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 124129.62729742973,
            "unit": "iter/sec",
            "range": "stddev: 6.982693759759335e-7",
            "extra": "mean: 8.056094437501839 usec\nrounds: 26409"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 141953.22006326643,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011861832358473055",
            "extra": "mean: 7.04457425871928 usec\nrounds: 30286"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 95372.69760412749,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014438256311333896",
            "extra": "mean: 10.485181033158932 usec\nrounds: 45511"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 856044.3409537764,
            "unit": "iter/sec",
            "range": "stddev: 3.3060759987468894e-7",
            "extra": "mean: 1.1681637879713485 usec\nrounds: 30222"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8967.033534641276,
            "unit": "iter/sec",
            "range": "stddev: 0.000010971394972507683",
            "extra": "mean: 111.5196007840072 usec\nrounds: 4847"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 150636.22197458713,
            "unit": "iter/sec",
            "range": "stddev: 9.779634787878593e-7",
            "extra": "mean: 6.638509562253252 usec\nrounds: 62799"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 201427.9838277076,
            "unit": "iter/sec",
            "range": "stddev: 8.708979255834827e-7",
            "extra": "mean: 4.964553489525839 usec\nrounds: 68677"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 401615.8480328642,
            "unit": "iter/sec",
            "range": "stddev: 4.65391377387468e-7",
            "extra": "mean: 2.4899415819820185 usec\nrounds: 25095"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2290290.40578197,
            "unit": "iter/sec",
            "range": "stddev: 0.000001177678976197621",
            "extra": "mean: 436.6258521082927 nsec\nrounds: 30953"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 635.2829571467512,
            "unit": "iter/sec",
            "range": "stddev: 0.0002704431813610022",
            "extra": "mean: 1.574101727034051 msec\nrounds: 381"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 428.25415999252016,
            "unit": "iter/sec",
            "range": "stddev: 0.00030913057841812526",
            "extra": "mean: 2.335061964179089 msec\nrounds: 335"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 623.9845189396767,
            "unit": "iter/sec",
            "range": "stddev: 0.00018123214995066175",
            "extra": "mean: 1.6026038621908092 msec\nrounds: 283"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 499.6227922936794,
            "unit": "iter/sec",
            "range": "stddev: 0.0002838581562127997",
            "extra": "mean: 2.0015099699699004 msec\nrounds: 333"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 364.3333005760025,
            "unit": "iter/sec",
            "range": "stddev: 0.00016933172491416786",
            "extra": "mean: 2.7447394965517105 msec\nrounds: 290"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c43e1f597437f585b7e5d7bcf80a5aeaaa7802c5",
          "message": "Merge pull request #36 from stormsia/release-please--branches--main--components--maily\n\nchore(main): release 0.9.0",
          "timestamp": "2026-11-13T22:52:25+03:00",
          "tree_id": "e40791c5ec474da1bcd66110318365237f877d7e",
          "url": "https://github.com/stormsia/maily/commit/c43e1f597437f585b7e5d7bcf80a5aeaaa7802c5"
        },
        "date": 1794599585647,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 88490.44091745223,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016034946429443994",
            "extra": "mean: 11.300655637289049 usec\nrounds: 816"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 87620.94824658551,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013855372066850879",
            "extra": "mean: 11.412795912522766 usec\nrounds: 20991"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 99996.87584583009,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015889649515225797",
            "extra": "mean: 10.000312425177636 usec\nrounds: 30913"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 67123.26532590485,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019831254392003235",
            "extra": "mean: 14.897964143202527 usec\nrounds: 40857"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 572027.1042964256,
            "unit": "iter/sec",
            "range": "stddev: 4.03367293203949e-7",
            "extra": "mean: 1.7481689110343241 usec\nrounds: 32674"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6158.811299691994,
            "unit": "iter/sec",
            "range": "stddev: 0.000008563768447471053",
            "extra": "mean: 162.3689948172321 usec\nrounds: 3666"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 129443.67738373284,
            "unit": "iter/sec",
            "range": "stddev: 8.030031990793565e-7",
            "extra": "mean: 7.725367667325479 usec\nrounds: 31213"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 131696.17767544748,
            "unit": "iter/sec",
            "range": "stddev: 0.000001064725504655741",
            "extra": "mean: 7.593234804918967 usec\nrounds: 49901"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 277179.22625010886,
            "unit": "iter/sec",
            "range": "stddev: 6.865829604348524e-7",
            "extra": "mean: 3.6077739790559336 usec\nrounds: 25418"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1643464.1633627852,
            "unit": "iter/sec",
            "range": "stddev: 3.068722055228562e-7",
            "extra": "mean: 608.4708278359069 nsec\nrounds: 33388"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 425.2877408253135,
            "unit": "iter/sec",
            "range": "stddev: 0.0005303082546332463",
            "extra": "mean: 2.351349225490017 msec\nrounds: 204"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 285.18867791171255,
            "unit": "iter/sec",
            "range": "stddev: 0.00033909116299652613",
            "extra": "mean: 3.506450562211925 msec\nrounds: 217"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 410.25213420643115,
            "unit": "iter/sec",
            "range": "stddev: 0.00032030785704015264",
            "extra": "mean: 2.437525406014875 msec\nrounds: 133"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 335.32242967139155,
            "unit": "iter/sec",
            "range": "stddev: 0.0004745539912066766",
            "extra": "mean: 2.982204324894035 msec\nrounds: 237"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 260.2317394268428,
            "unit": "iter/sec",
            "range": "stddev: 0.00022230555840521994",
            "extra": "mean: 3.842728800885271 msec\nrounds: 226"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "5dfaef258d6d478f38ac1d2eae0e0456a62b60a2",
          "message": "Merge branch 'main' of https://github.com/stormsia/maily",
          "timestamp": "2026-11-13T23:44:22+03:00",
          "tree_id": "b387723cbe8b1c6ecfba1e0b675b11be9afda042",
          "url": "https://github.com/stormsia/maily/commit/5dfaef258d6d478f38ac1d2eae0e0456a62b60a2"
        },
        "date": 1794602699981,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 103960.94097053152,
            "unit": "iter/sec",
            "range": "stddev: 0.000002353397902254271",
            "extra": "mean: 9.618997198990892 usec\nrounds: 714"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 100870.20030148471,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018230261724424047",
            "extra": "mean: 9.913730685684786 usec\nrounds: 20723"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 114509.43931585203,
            "unit": "iter/sec",
            "range": "stddev: 0.000001766865524930219",
            "extra": "mean: 8.732904518392536 usec\nrounds: 31095"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 76794.70513976506,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018076091139000265",
            "extra": "mean: 13.021731096955408 usec\nrounds: 44239"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 746137.520117853,
            "unit": "iter/sec",
            "range": "stddev: 3.518026044202633e-7",
            "extra": "mean: 1.3402355102609627 usec\nrounds: 27761"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7430.868742727319,
            "unit": "iter/sec",
            "range": "stddev: 0.000004643200329206944",
            "extra": "mean: 134.57376716265 usec\nrounds: 4166"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 120753.97136160207,
            "unit": "iter/sec",
            "range": "stddev: 8.193889558327857e-7",
            "extra": "mean: 8.281301134233212 usec\nrounds: 55633"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 154104.41575019868,
            "unit": "iter/sec",
            "range": "stddev: 9.398113657840052e-7",
            "extra": "mean: 6.489106721127236 usec\nrounds: 51911"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 328108.39514938963,
            "unit": "iter/sec",
            "range": "stddev: 6.082819098984909e-7",
            "extra": "mean: 3.047773280975314 usec\nrounds: 25450"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2051528.0068493944,
            "unit": "iter/sec",
            "range": "stddev: 2.777927445912119e-7",
            "extra": "mean: 487.4415541300536 nsec\nrounds: 29908"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 472.4453572729626,
            "unit": "iter/sec",
            "range": "stddev: 0.00033996451013654054",
            "extra": "mean: 2.116646898113626 msec\nrounds: 265"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 306.3253080808342,
            "unit": "iter/sec",
            "range": "stddev: 0.0003366896140976094",
            "extra": "mean: 3.2645033682170213 msec\nrounds: 258"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 434.4517099229794,
            "unit": "iter/sec",
            "range": "stddev: 0.0002461995808550987",
            "extra": "mean: 2.3017517877355864 msec\nrounds: 212"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 370.8750700332033,
            "unit": "iter/sec",
            "range": "stddev: 0.0003895608520088924",
            "extra": "mean: 2.6963257463233457 msec\nrounds: 272"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 270.4652019504566,
            "unit": "iter/sec",
            "range": "stddev: 0.00017752910165941274",
            "extra": "mean: 3.697333308641969 msec\nrounds: 243"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "bbce28b195ad14f3dc1c92bfefdcf202e3fa229c",
          "message": "refactor(logging): use f-strings for improved readability in log messages",
          "timestamp": "2026-11-14T00:34:31+03:00",
          "tree_id": "a2b4ed6bedf688b9c3af3be9503d4cc2567f9231",
          "url": "https://github.com/stormsia/maily/commit/bbce28b195ad14f3dc1c92bfefdcf202e3fa229c"
        },
        "date": 1794605716761,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 58904.98745418911,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031066836767656156",
            "extra": "mean: 16.9764911804405 usec\nrounds: 737"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 53255.078887240685,
            "unit": "iter/sec",
            "range": "stddev: 0.000007003157572937052",
            "extra": "mean: 18.77755175459122 usec\nrounds: 16984"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 69847.26423048344,
            "unit": "iter/sec",
            "range": "stddev: 0.000002519018474869252",
            "extra": "mean: 14.31695301193443 usec\nrounds: 22112"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 46625.880671078,
            "unit": "iter/sec",
            "range": "stddev: 0.000002952814375529594",
            "extra": "mean: 21.447316074402845 usec\nrounds: 34359"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 454033.5825228183,
            "unit": "iter/sec",
            "range": "stddev: 5.487172521950133e-7",
            "extra": "mean: 2.202480253648954 usec\nrounds: 33905"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4645.58869713068,
            "unit": "iter/sec",
            "range": "stddev: 0.000014210504537667277",
            "extra": "mean: 215.2579716361123 usec\nrounds: 2891"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98730.6629633402,
            "unit": "iter/sec",
            "range": "stddev: 0.000001039028030217589",
            "extra": "mean: 10.128565634886005 usec\nrounds: 51238"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102385.79787326657,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013277789713947634",
            "extra": "mean: 9.766979608224599 usec\nrounds: 48549"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 201661.1402390401,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013274867779531719",
            "extra": "mean: 4.958813576153764 usec\nrounds: 19107"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1098191.1124205878,
            "unit": "iter/sec",
            "range": "stddev: 0.000005270439673403712",
            "extra": "mean: 910.5883199107676 nsec\nrounds: 35445"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 288.9985282010106,
            "unit": "iter/sec",
            "range": "stddev: 0.00044620315822666376",
            "extra": "mean: 3.460225234449838 msec\nrounds: 209"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 194.9677164091502,
            "unit": "iter/sec",
            "range": "stddev: 0.0007068613981956119",
            "extra": "mean: 5.129054278409081 msec\nrounds: 176"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 269.74188893176756,
            "unit": "iter/sec",
            "range": "stddev: 0.0005299573578459798",
            "extra": "mean: 3.707247709876291 msec\nrounds: 162"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 240.69899049976058,
            "unit": "iter/sec",
            "range": "stddev: 0.0004527687927094582",
            "extra": "mean: 4.154566655737572 msec\nrounds: 183"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 193.82603966757534,
            "unit": "iter/sec",
            "range": "stddev: 0.0003695136159749913",
            "extra": "mean: 5.159265502793469 msec\nrounds: 179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "d192db4f745ab3763615f03b1c2636cf55e8dc1c",
          "message": "refactor(logging): replace logging with loguru for enhanced logging capabilities",
          "timestamp": "2026-11-14T00:45:30+03:00",
          "tree_id": "2f769d683bc46b6395eeaafad6b1900a19d862fe",
          "url": "https://github.com/stormsia/maily/commit/d192db4f745ab3763615f03b1c2636cf55e8dc1c"
        },
        "date": 1794606383823,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 88433.99474273746,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021435769250570593",
            "extra": "mean: 11.307868686799583 usec\nrounds: 693"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 87422.30000365243,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011645054248570313",
            "extra": "mean: 11.438729019463235 usec\nrounds: 16134"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 99827.63394899896,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016196933000972785",
            "extra": "mean: 10.017266366454113 usec\nrounds: 27312"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 67099.40664953215,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019389540395643025",
            "extra": "mean: 14.903261443474664 usec\nrounds: 15227"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 561785.6024044383,
            "unit": "iter/sec",
            "range": "stddev: 4.458409162475049e-7",
            "extra": "mean: 1.7800384981744055 usec\nrounds: 29404"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6109.198527262387,
            "unit": "iter/sec",
            "range": "stddev: 0.000013766110498538811",
            "extra": "mean: 163.687592658429 usec\nrounds: 3378"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128030.7843069888,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010608201778327375",
            "extra": "mean: 7.810621526790202 usec\nrounds: 57584"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 133933.27534895227,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010289202612301343",
            "extra": "mean: 7.466404427089393 usec\nrounds: 56606"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 270242.4804725403,
            "unit": "iter/sec",
            "range": "stddev: 8.106393575469969e-7",
            "extra": "mean: 3.700380481452883 usec\nrounds: 25381"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1711422.5747519522,
            "unit": "iter/sec",
            "range": "stddev: 4.6353424502349983e-7",
            "extra": "mean: 584.3092259928478 nsec\nrounds: 34457"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 443.4292359683002,
            "unit": "iter/sec",
            "range": "stddev: 0.00040005427375732627",
            "extra": "mean: 2.2551512595157073 msec\nrounds: 289"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 271.90188389744145,
            "unit": "iter/sec",
            "range": "stddev: 0.0008592614274978513",
            "extra": "mean: 3.6777972468082996 msec\nrounds: 235"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 376.23368348248636,
            "unit": "iter/sec",
            "range": "stddev: 0.00048331172252995096",
            "extra": "mean: 2.657922572864346 msec\nrounds: 199"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 333.27379795051485,
            "unit": "iter/sec",
            "range": "stddev: 0.0004363548852250171",
            "extra": "mean: 3.0005359141629304 msec\nrounds: 233"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 259.5653178716325,
            "unit": "iter/sec",
            "range": "stddev: 0.00013618562726154824",
            "extra": "mean: 3.8525948235293437 msec\nrounds: 221"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "e58a1d333cacb34856a864f4859b1147b6aa22bc",
          "message": "refactor(telemetry): enhance telemetry data handling and improve cleanup logic",
          "timestamp": "2026-11-14T01:07:50+03:00",
          "tree_id": "0c167080f53870f03167eff25e01ee1d55c2359d",
          "url": "https://github.com/stormsia/maily/commit/e58a1d333cacb34856a864f4859b1147b6aa22bc"
        },
        "date": 1794607720692,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 88405.51029630803,
            "unit": "iter/sec",
            "range": "stddev: 0.000001471426179447579",
            "extra": "mean: 11.311512106522638 usec\nrounds: 826"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 86457.02628573033,
            "unit": "iter/sec",
            "range": "stddev: 0.00000130077710154582",
            "extra": "mean: 11.566439917735746 usec\nrounds: 19931"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 98032.04047742732,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015969794030264902",
            "extra": "mean: 10.200746563367293 usec\nrounds: 29171"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 65496.54789703181,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031843669232800227",
            "extra": "mean: 15.267980254045089 usec\nrounds: 43300"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 536839.9290708447,
            "unit": "iter/sec",
            "range": "stddev: 4.446865183493255e-7",
            "extra": "mean: 1.8627526490639148 usec\nrounds: 34635"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6075.417265871568,
            "unit": "iter/sec",
            "range": "stddev: 0.00000679125237179777",
            "extra": "mean: 164.5977479797911 usec\nrounds: 3960"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 123039.89588903004,
            "unit": "iter/sec",
            "range": "stddev: 0.000004074142005557747",
            "extra": "mean: 8.127445108551637 usec\nrounds: 55045"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135974.09124230852,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011309031311539087",
            "extra": "mean: 7.354342219636388 usec\nrounds: 49702"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 276847.4750558111,
            "unit": "iter/sec",
            "range": "stddev: 5.745558845988382e-7",
            "extra": "mean: 3.6120972380131144 usec\nrounds: 25525"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1703591.6632836757,
            "unit": "iter/sec",
            "range": "stddev: 3.8112498814999175e-7",
            "extra": "mean: 586.9951242145071 nsec\nrounds: 34456"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 447.0866620029347,
            "unit": "iter/sec",
            "range": "stddev: 0.0004323245524403094",
            "extra": "mean: 2.2367028251749455 msec\nrounds: 286"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 288.6298812359418,
            "unit": "iter/sec",
            "range": "stddev: 0.00037903588932979574",
            "extra": "mean: 3.4646447405857663 msec\nrounds: 239"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 373.5083923252508,
            "unit": "iter/sec",
            "range": "stddev: 0.0009379233512022273",
            "extra": "mean: 2.677316013636451 msec\nrounds: 220"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 339.21761301961845,
            "unit": "iter/sec",
            "range": "stddev: 0.00035650163601747996",
            "extra": "mean: 2.947960134199062 msec\nrounds: 231"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 260.1280060522317,
            "unit": "iter/sec",
            "range": "stddev: 0.0001725176799042144",
            "extra": "mean: 3.8442611973091734 msec\nrounds: 223"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "82692caeb87281938bfb1bf472aed3643e183d80",
          "message": "docs: update README files with translations and enhance prerequisites section",
          "timestamp": "2026-11-14T01:21:41+03:00",
          "tree_id": "81a02648270a968d2241590b49d25c685e77959a",
          "url": "https://github.com/stormsia/maily/commit/82692caeb87281938bfb1bf472aed3643e183d80"
        },
        "date": 1794608540635,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 108659.61360573553,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018769685155955106",
            "extra": "mean: 9.203051316089121 usec\nrounds: 760"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 108385.37122680103,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014936725513795917",
            "extra": "mean: 9.226337361593357 usec\nrounds: 18701"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 121992.06479258894,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013681566209055348",
            "extra": "mean: 8.197254482905928 usec\nrounds: 31118"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 80929.08163178647,
            "unit": "iter/sec",
            "range": "stddev: 0.000001771801728670312",
            "extra": "mean: 12.356497563506647 usec\nrounds: 31192"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 807090.6349599377,
            "unit": "iter/sec",
            "range": "stddev: 4.4312897401068607e-7",
            "extra": "mean: 1.2390182176375246 usec\nrounds: 26897"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7880.926099749703,
            "unit": "iter/sec",
            "range": "stddev: 0.000005741771178438402",
            "extra": "mean: 126.88864066772048 usec\nrounds: 4013"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 126935.73109087163,
            "unit": "iter/sec",
            "range": "stddev: 8.573906178687898e-7",
            "extra": "mean: 7.8780024458528 usec\nrounds: 53152"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 161612.32097902446,
            "unit": "iter/sec",
            "range": "stddev: 8.776134847918708e-7",
            "extra": "mean: 6.187647042887215 usec\nrounds: 59214"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 353322.8822359089,
            "unit": "iter/sec",
            "range": "stddev: 5.063768191471702e-7",
            "extra": "mean: 2.8302723946769848 usec\nrounds: 22416"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2191787.2592185102,
            "unit": "iter/sec",
            "range": "stddev: 3.181874126304009e-7",
            "extra": "mean: 456.24865998927004 nsec\nrounds: 19963"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 403.82143935991377,
            "unit": "iter/sec",
            "range": "stddev: 0.0002651677946471011",
            "extra": "mean: 2.4763420228135296 msec\nrounds: 263"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 264.3657876349819,
            "unit": "iter/sec",
            "range": "stddev: 0.0003710772876370701",
            "extra": "mean: 3.782637719297972 msec\nrounds: 228"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 367.88169321653237,
            "unit": "iter/sec",
            "range": "stddev: 0.00033197053642696405",
            "extra": "mean: 2.718265188073405 msec\nrounds: 218"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 315.0570618044821,
            "unit": "iter/sec",
            "range": "stddev: 0.000504390314828234",
            "extra": "mean: 3.1740282038832044 msec\nrounds: 206"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 276.41998481217774,
            "unit": "iter/sec",
            "range": "stddev: 0.0002716748400770437",
            "extra": "mean: 3.6176834344285247 msec\nrounds: 244"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89c7b82b24798954e6fa876d6b2ce6768462a332",
          "message": "Merge pull request #39 from stormsia/release-please--branches--main--components--maily\n\nchore(main): release 0.9.1",
          "timestamp": "2026-11-14T01:36:52+03:00",
          "tree_id": "c9937fa2c7348a548e3d831c401a8e42ff16e357",
          "url": "https://github.com/stormsia/maily/commit/89c7b82b24798954e6fa876d6b2ce6768462a332"
        },
        "date": 1794609453327,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60088.54270508349,
            "unit": "iter/sec",
            "range": "stddev: 0.000003412515303942059",
            "extra": "mean: 16.64210771274704 usec\nrounds: 752"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59337.69525744953,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023789153772881377",
            "extra": "mean: 16.852693648805907 usec\nrounds: 17036"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71064.12972230579,
            "unit": "iter/sec",
            "range": "stddev: 0.000002201930977416482",
            "extra": "mean: 14.071796895390916 usec\nrounds: 29118"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47549.31207725724,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027588242383088733",
            "extra": "mean: 21.03079847664712 usec\nrounds: 32428"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 459463.3060532224,
            "unit": "iter/sec",
            "range": "stddev: 5.120560976148384e-7",
            "extra": "mean: 2.1764523669800173 usec\nrounds: 35763"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4787.363515128632,
            "unit": "iter/sec",
            "range": "stddev: 0.000006126883854447964",
            "extra": "mean: 208.88323956179272 usec\nrounds: 3377"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98976.08610310289,
            "unit": "iter/sec",
            "range": "stddev: 0.000001001422907482068",
            "extra": "mean: 10.103450635119124 usec\nrounds: 53611"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103383.20130629707,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010417463783842142",
            "extra": "mean: 9.67275134997285 usec\nrounds: 51112"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 212634.48499835076,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011990263971703278",
            "extra": "mean: 4.7029060220770695 usec\nrounds: 25091"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1222748.0923167593,
            "unit": "iter/sec",
            "range": "stddev: 3.871523193242379e-7",
            "extra": "mean: 817.8299408386603 nsec\nrounds: 41415"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 301.2730947376468,
            "unit": "iter/sec",
            "range": "stddev: 0.0003571600968478786",
            "extra": "mean: 3.3192476111111593 msec\nrounds: 198"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 197.2300366990277,
            "unit": "iter/sec",
            "range": "stddev: 0.0003771148563886897",
            "extra": "mean: 5.070221639343891 msec\nrounds: 183"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 276.4693190874403,
            "unit": "iter/sec",
            "range": "stddev: 0.0002786730601871789",
            "extra": "mean: 3.6170378807339745 msec\nrounds: 109"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 242.85461215370208,
            "unit": "iter/sec",
            "range": "stddev: 0.0005662634163520845",
            "extra": "mean: 4.117689967391282 msec\nrounds: 184"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 191.50272955814646,
            "unit": "iter/sec",
            "range": "stddev: 0.00057939444055859",
            "extra": "mean: 5.221857684782333 msec\nrounds: 184"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "f3bc101c779a50180f6cc1423830de889739d7fd",
          "message": "ci(pages): enable include-hidden-files to publish .well-known directory and .nojekyll",
          "timestamp": "2026-11-14T03:28:04+03:00",
          "tree_id": "511aaae370599539c709f1c2e3ebc461bbd16f32",
          "url": "https://github.com/stormsia/maily/commit/f3bc101c779a50180f6cc1423830de889739d7fd"
        },
        "date": 1794616145537,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 88588.04566586285,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021186216259893878",
            "extra": "mean: 11.288204773946685 usec\nrounds: 796"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 86447.25016166782,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011116334794766683",
            "extra": "mean: 11.567747940274185 usec\nrounds: 21483"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 97485.41408967668,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021355078325886394",
            "extra": "mean: 10.257944835522796 usec\nrounds: 23439"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 65844.5296813851,
            "unit": "iter/sec",
            "range": "stddev: 0.00000243035822965399",
            "extra": "mean: 15.187290498373928 usec\nrounds: 40730"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 578423.068514105,
            "unit": "iter/sec",
            "range": "stddev: 3.6505366600747937e-7",
            "extra": "mean: 1.7288383787473622 usec\nrounds: 33727"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6079.657250605815,
            "unit": "iter/sec",
            "range": "stddev: 0.000005428763353699286",
            "extra": "mean: 164.48295665028712 usec\nrounds: 4060"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128154.64860622803,
            "unit": "iter/sec",
            "range": "stddev: 8.288004139158275e-7",
            "extra": "mean: 7.803072388522021 usec\nrounds: 59899"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 136292.7661209675,
            "unit": "iter/sec",
            "range": "stddev: 8.029615894854177e-7",
            "extra": "mean: 7.3371465592857925 usec\nrounds: 56994"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 272544.11278544174,
            "unit": "iter/sec",
            "range": "stddev: 7.303281497551496e-7",
            "extra": "mean: 3.6691308052111262 usec\nrounds: 26291"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1716992.0785980409,
            "unit": "iter/sec",
            "range": "stddev: 3.0840741310912943e-7",
            "extra": "mean: 582.4138692687042 nsec\nrounds: 34407"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 474.5646596913002,
            "unit": "iter/sec",
            "range": "stddev: 0.00032818855109113744",
            "extra": "mean: 2.1071944140351504 msec\nrounds: 285"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 299.34325292907715,
            "unit": "iter/sec",
            "range": "stddev: 0.0003598758610500686",
            "extra": "mean: 3.3406465327512436 msec\nrounds: 229"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 394.7588051501716,
            "unit": "iter/sec",
            "range": "stddev: 0.0004196941413401656",
            "extra": "mean: 2.533192387233988 msec\nrounds: 235"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 369.1545569159748,
            "unit": "iter/sec",
            "range": "stddev: 0.00028251713849509997",
            "extra": "mean: 2.7088924713656324 msec\nrounds: 227"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 263.0155167653516,
            "unit": "iter/sec",
            "range": "stddev: 0.000033591946168993934",
            "extra": "mean: 3.8020570508474854 msec\nrounds: 236"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "ddf7f264bc5438fdecd69ce69fc89201c9beaf15",
          "message": "feat(deploy): add Portainer app template v3 schema",
          "timestamp": "2026-11-14T03:45:25+03:00",
          "tree_id": "a531ffb1198cdb2ba87922f4e4f0f3bae33ca16a",
          "url": "https://github.com/stormsia/maily/commit/ddf7f264bc5438fdecd69ce69fc89201c9beaf15"
        },
        "date": 1794617185264,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 59694.837703400044,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026326746200788067",
            "extra": "mean: 16.751867304985453 usec\nrounds: 731"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57459.19256015476,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025031345828958175",
            "extra": "mean: 17.403655628350283 usec\nrounds: 16639"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71786.62744448073,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022432054175282703",
            "extra": "mean: 13.930171058299022 usec\nrounds: 25541"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47519.892879747895,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031028415867723908",
            "extra": "mean: 21.04381848104253 usec\nrounds: 32812"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 476493.0806279655,
            "unit": "iter/sec",
            "range": "stddev: 5.272114866229965e-7",
            "extra": "mean: 2.0986663619167563 usec\nrounds: 30626"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4680.4276707341305,
            "unit": "iter/sec",
            "range": "stddev: 0.000008071227173906022",
            "extra": "mean: 213.65568925524042 usec\nrounds: 3276"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98224.20856488665,
            "unit": "iter/sec",
            "range": "stddev: 0.0000038592496980306295",
            "extra": "mean: 10.180789589558287 usec\nrounds: 50411"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103192.10592643045,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010565290556989492",
            "extra": "mean: 9.690663748183777 usec\nrounds: 49683"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 212830.56567422123,
            "unit": "iter/sec",
            "range": "stddev: 8.049483288535103e-7",
            "extra": "mean: 4.698573237505253 usec\nrounds: 23376"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1221813.1701111991,
            "unit": "iter/sec",
            "range": "stddev: 4.5408403212260565e-7",
            "extra": "mean: 818.4557381297408 nsec\nrounds: 37120"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 296.1543245867034,
            "unit": "iter/sec",
            "range": "stddev: 0.00046841433541865607",
            "extra": "mean: 3.3766179217390957 msec\nrounds: 230"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 196.4681501688319,
            "unit": "iter/sec",
            "range": "stddev: 0.0006458865224527653",
            "extra": "mean: 5.089883521276428 msec\nrounds: 188"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 278.2150384515897,
            "unit": "iter/sec",
            "range": "stddev: 0.0006400789980686181",
            "extra": "mean: 3.5943420081298125 msec\nrounds: 123"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 243.155134722974,
            "unit": "iter/sec",
            "range": "stddev: 0.0002940167545088537",
            "extra": "mean: 4.112600793478194 msec\nrounds: 92"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 193.34279958584742,
            "unit": "iter/sec",
            "range": "stddev: 0.00024123511723293938",
            "extra": "mean: 5.172160546666666 msec\nrounds: 150"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "d22b7ec9b6988df07302f9f7019b1694af78ca96",
          "message": "fix(portainer): set MAILY_API_KEY default env in template",
          "timestamp": "2026-11-14T04:07:36+03:00",
          "tree_id": "6673394bbb316f36fa0274ef90f894b84c9fab03",
          "url": "https://github.com/stormsia/maily/commit/d22b7ec9b6988df07302f9f7019b1694af78ca96"
        },
        "date": 1794618499396,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60811.764336208944,
            "unit": "iter/sec",
            "range": "stddev: 0.000003295019567589473",
            "extra": "mean: 16.444186596384828 usec\nrounds: 761"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59247.04729852723,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024973756278185563",
            "extra": "mean: 16.878478263419858 usec\nrounds: 17390"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 72596.5533309083,
            "unit": "iter/sec",
            "range": "stddev: 0.00000262033332406291",
            "extra": "mean: 13.774758636843515 usec\nrounds: 29814"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48520.68692833126,
            "unit": "iter/sec",
            "range": "stddev: 0.000002881941635564054",
            "extra": "mean: 20.609765922668736 usec\nrounds: 35484"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 471032.76415505516,
            "unit": "iter/sec",
            "range": "stddev: 4.970532031134291e-7",
            "extra": "mean: 2.122994568740485 usec\nrounds: 35535"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4597.144778039231,
            "unit": "iter/sec",
            "range": "stddev: 0.000007572333468939641",
            "extra": "mean: 217.5263230292518 usec\nrounds: 3235"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97977.27558502836,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011585840414313425",
            "extra": "mean: 10.206448322112841 usec\nrounds: 52953"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103814.16398771465,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010654346595700945",
            "extra": "mean: 9.63259695582907 usec\nrounds: 49734"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 214949.54035287217,
            "unit": "iter/sec",
            "range": "stddev: 8.311705717780075e-7",
            "extra": "mean: 4.65225465641075 usec\nrounds: 22603"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1262884.609229504,
            "unit": "iter/sec",
            "range": "stddev: 3.0679151215399195e-7",
            "extra": "mean: 791.8379816269264 nsec\nrounds: 35712"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 310.33290443763923,
            "unit": "iter/sec",
            "range": "stddev: 0.0004294185180041544",
            "extra": "mean: 3.2223460216444693 msec\nrounds: 231"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 202.87549111972572,
            "unit": "iter/sec",
            "range": "stddev: 0.00041655600737088813",
            "extra": "mean: 4.92913162886618 msec\nrounds: 194"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 280.7043116157101,
            "unit": "iter/sec",
            "range": "stddev: 0.00036361432616796954",
            "extra": "mean: 3.562467545454094 msec\nrounds: 176"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 249.27423659383967,
            "unit": "iter/sec",
            "range": "stddev: 0.0006114942492415773",
            "extra": "mean: 4.0116460235293845 msec\nrounds: 170"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 195.95451550719977,
            "unit": "iter/sec",
            "range": "stddev: 0.0001952445876515121",
            "extra": "mean: 5.103225089820693 msec\nrounds: 167"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "cb7c5939232a506e19ee3a9bd6b75fbe97f2b6c5",
          "message": "feat(docs): update translation links in README files and add documentation section",
          "timestamp": "2026-11-14T04:35:39+03:00",
          "tree_id": "c77674ff6dae17f36376a2085c9f06bc33ddf2cf",
          "url": "https://github.com/stormsia/maily/commit/cb7c5939232a506e19ee3a9bd6b75fbe97f2b6c5"
        },
        "date": 1794620196953,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 88464.27024547626,
            "unit": "iter/sec",
            "range": "stddev: 0.000002453318874865543",
            "extra": "mean: 11.30399874689676 usec\nrounds: 798"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 86049.80207899873,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020795487914051158",
            "extra": "mean: 11.62117722341699 usec\nrounds: 20003"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 100020.20987596929,
            "unit": "iter/sec",
            "range": "stddev: 0.000001653216048394888",
            "extra": "mean: 9.997979420759629 usec\nrounds: 31974"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 66876.81601166466,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020300281530633415",
            "extra": "mean: 14.952864978284552 usec\nrounds: 39327"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 577696.8887747107,
            "unit": "iter/sec",
            "range": "stddev: 3.7306269386844113e-7",
            "extra": "mean: 1.731011572731489 usec\nrounds: 31194"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6107.156195944799,
            "unit": "iter/sec",
            "range": "stddev: 0.000007062287914497773",
            "extra": "mean: 163.74233242372415 usec\nrounds: 4031"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128903.48847931466,
            "unit": "iter/sec",
            "range": "stddev: 7.741359626383732e-7",
            "extra": "mean: 7.757741949400163 usec\nrounds: 57884"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 136104.71726583698,
            "unit": "iter/sec",
            "range": "stddev: 8.462127131053706e-7",
            "extra": "mean: 7.347283915566425 usec\nrounds: 54562"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 271812.33648912265,
            "unit": "iter/sec",
            "range": "stddev: 6.588116913249731e-7",
            "extra": "mean: 3.679008881335369 usec\nrounds: 27023"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1646898.6656699476,
            "unit": "iter/sec",
            "range": "stddev: 4.187232032682523e-7",
            "extra": "mean: 607.2019006665518 nsec\nrounds: 33462"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 447.1712074266978,
            "unit": "iter/sec",
            "range": "stddev: 0.0003361876348800602",
            "extra": "mean: 2.2362799379562563 msec\nrounds: 274"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 283.4930975559426,
            "unit": "iter/sec",
            "range": "stddev: 0.0003698230125014389",
            "extra": "mean: 3.5274227436971968 msec\nrounds: 238"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 388.45696334420563,
            "unit": "iter/sec",
            "range": "stddev: 0.00043033469370101605",
            "extra": "mean: 2.5742877444931156 msec\nrounds: 227"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 353.37622519723647,
            "unit": "iter/sec",
            "range": "stddev: 0.00039707852445218316",
            "extra": "mean: 2.8298451584903637 msec\nrounds: 265"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 259.80838821856423,
            "unit": "iter/sec",
            "range": "stddev: 0.00018891423349116373",
            "extra": "mean: 3.848990430435019 msec\nrounds: 230"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "c74cb57a96734137cd3650754863e11838585d24",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-14T04:44:12Z",
          "url": "https://github.com/stormsia/maily/commit/c74cb57a96734137cd3650754863e11838585d24"
        },
        "date": 1794645952620,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 81954.65843445907,
            "unit": "iter/sec",
            "range": "stddev: 0.000003140935340479359",
            "extra": "mean: 12.201868924872915 usec\nrounds: 679"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 79301.64307672184,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022092617728651654",
            "extra": "mean: 12.610079201417447 usec\nrounds: 18232"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 84626.95109713808,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022564669854402766",
            "extra": "mean: 11.816566555164695 usec\nrounds: 27203"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 55963.93891819192,
            "unit": "iter/sec",
            "range": "stddev: 0.00000295772684532701",
            "extra": "mean: 17.86864933616985 usec\nrounds: 30505"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 557728.516368612,
            "unit": "iter/sec",
            "range": "stddev: 5.723096127065051e-7",
            "extra": "mean: 1.792987036974605 usec\nrounds: 31937"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5580.393803668541,
            "unit": "iter/sec",
            "range": "stddev: 0.000018726302327523723",
            "extra": "mean: 179.19882273229564 usec\nrounds: 3616"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 90263.35337070755,
            "unit": "iter/sec",
            "range": "stddev: 0.000007943739824420103",
            "extra": "mean: 11.078693208893366 usec\nrounds: 49933"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 114709.56704381011,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015592973965649842",
            "extra": "mean: 8.717668680748119 usec\nrounds: 46837"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 248403.18493205993,
            "unit": "iter/sec",
            "range": "stddev: 7.690708236115486e-7",
            "extra": "mean: 4.025713278489191 usec\nrounds: 22977"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1318525.2140662165,
            "unit": "iter/sec",
            "range": "stddev: 3.6345494178243643e-7",
            "extra": "mean: 758.423114955904 nsec\nrounds: 29323"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 331.0793441640604,
            "unit": "iter/sec",
            "range": "stddev: 0.0004534752295067446",
            "extra": "mean: 3.020424009008753 msec\nrounds: 222"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 221.16471475232154,
            "unit": "iter/sec",
            "range": "stddev: 0.00047601171575117",
            "extra": "mean: 4.521516920634841 msec\nrounds: 189"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 296.56397526444437,
            "unit": "iter/sec",
            "range": "stddev: 0.00043659954358042424",
            "extra": "mean: 3.371953721311922 msec\nrounds: 183"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 270.5298096235724,
            "unit": "iter/sec",
            "range": "stddev: 0.0002427849076237655",
            "extra": "mean: 3.696450315000206 msec\nrounds: 200"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 212.44392503872052,
            "unit": "iter/sec",
            "range": "stddev: 0.00013414229073197923",
            "extra": "mean: 4.7071244791666205 msec\nrounds: 192"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "fd758d87b4c3c7781d93e50600f1e7503ff37652",
          "message": "feat(portal): migrate developer portal to React SSG and retire legacy python builder",
          "timestamp": "2026-11-15T04:08:37+03:00",
          "tree_id": "28b51260fe5eb9dcbb59cdf70eb450f6cee6765d",
          "url": "https://github.com/stormsia/maily/commit/fd758d87b4c3c7781d93e50600f1e7503ff37652"
        },
        "date": 1794704965910,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 123145.95353817237,
            "unit": "iter/sec",
            "range": "stddev: 0.00000157738534483579",
            "extra": "mean: 8.120445465469746 usec\nrounds: 871"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 122480.31976593615,
            "unit": "iter/sec",
            "range": "stddev: 8.568882528211115e-7",
            "extra": "mean: 8.164576986009118 usec\nrounds: 22004"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 133843.1283934776,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011488427495571781",
            "extra": "mean: 7.4714332517703745 usec\nrounds: 31499"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 89753.21088664465,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015174551672630605",
            "extra": "mean: 11.14166267837445 usec\nrounds: 43377"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 838017.058320023,
            "unit": "iter/sec",
            "range": "stddev: 2.1621286250951793e-7",
            "extra": "mean: 1.1932931317707363 usec\nrounds: 30488"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8729.013291456682,
            "unit": "iter/sec",
            "range": "stddev: 0.000003892706044739316",
            "extra": "mean: 114.56048543066451 usec\nrounds: 4633"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 141390.1067551544,
            "unit": "iter/sec",
            "range": "stddev: 0.00000122711315564727",
            "extra": "mean: 7.072630631305077 usec\nrounds: 60043"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 187986.5717669955,
            "unit": "iter/sec",
            "range": "stddev: 6.062459436406425e-7",
            "extra": "mean: 5.319528892943875 usec\nrounds: 58734"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 380541.1041331984,
            "unit": "iter/sec",
            "range": "stddev: 4.153313894268732e-7",
            "extra": "mean: 2.6278370171806102 usec\nrounds: 25291"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2234763.68817954,
            "unit": "iter/sec",
            "range": "stddev: 2.658192576975235e-7",
            "extra": "mean: 447.47460561013935 nsec\nrounds: 30676"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 578.1657582326418,
            "unit": "iter/sec",
            "range": "stddev: 0.0007090128045393917",
            "extra": "mean: 1.7296077911234946 msec\nrounds: 383"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 385.57784263501287,
            "unit": "iter/sec",
            "range": "stddev: 0.0005962467454878415",
            "extra": "mean: 2.59351002424327 msec\nrounds: 330"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 557.4854407487077,
            "unit": "iter/sec",
            "range": "stddev: 0.00023104449828993602",
            "extra": "mean: 1.7937688178134152 msec\nrounds: 247"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 486.9047303501888,
            "unit": "iter/sec",
            "range": "stddev: 0.00033922353634053805",
            "extra": "mean: 2.053789864150192 msec\nrounds: 265"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 353.42413709325587,
            "unit": "iter/sec",
            "range": "stddev: 0.0000824264127468553",
            "extra": "mean: 2.829461530908785 msec\nrounds: 275"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "e33d4e043268c690567534acaf209ee6ed4fda5c",
          "message": "fix(ci): conform to ARD spec, fix portal tests and gitleaks allowlist",
          "timestamp": "2026-11-15T04:34:01+03:00",
          "tree_id": "a0164833bc630b2abe5190f737dc8fce836f255c",
          "url": "https://github.com/stormsia/maily/commit/e33d4e043268c690567534acaf209ee6ed4fda5c"
        },
        "date": 1794706480184,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60792.23032324661,
            "unit": "iter/sec",
            "range": "stddev: 0.00000281454318334921",
            "extra": "mean: 16.449470510997283 usec\nrounds: 763"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59928.815633844366,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024146650662588817",
            "extra": "mean: 16.686463588899247 usec\nrounds: 17632"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 72197.6270648717,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026107579031073004",
            "extra": "mean: 13.850870737087666 usec\nrounds: 30349"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47347.664340062816,
            "unit": "iter/sec",
            "range": "stddev: 0.000002695419937757433",
            "extra": "mean: 21.120365997734307 usec\nrounds: 27257"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 472848.707562353,
            "unit": "iter/sec",
            "range": "stddev: 5.165733549917215e-7",
            "extra": "mean: 2.1148413520156093 usec\nrounds: 34586"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4756.043924825358,
            "unit": "iter/sec",
            "range": "stddev: 0.000009013303829875287",
            "extra": "mean: 210.25878141710393 usec\nrounds: 2992"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97978.23407487542,
            "unit": "iter/sec",
            "range": "stddev: 9.710598658879051e-7",
            "extra": "mean: 10.206348475680784 usec\nrounds: 52810"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103212.66447458677,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010498435899042224",
            "extra": "mean: 9.68873350078296 usec\nrounds: 49366"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 213765.50211633756,
            "unit": "iter/sec",
            "range": "stddev: 8.377993523338137e-7",
            "extra": "mean: 4.678023301700806 usec\nrounds: 26350"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1177995.6211960933,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026809302874128437",
            "extra": "mean: 848.8995901229556 nsec\nrounds: 39767"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 296.0733262932928,
            "unit": "iter/sec",
            "range": "stddev: 0.0004291334824221756",
            "extra": "mean: 3.3775416803653275 msec\nrounds: 219"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 199.93373883148826,
            "unit": "iter/sec",
            "range": "stddev: 0.0007461244503093567",
            "extra": "mean: 5.001657078212487 msec\nrounds: 179"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 273.89876457096994,
            "unit": "iter/sec",
            "range": "stddev: 0.0005276312998427689",
            "extra": "mean: 3.650983974193465 msec\nrounds: 155"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 246.6778618666372,
            "unit": "iter/sec",
            "range": "stddev: 0.000417832946522015",
            "extra": "mean: 4.053870065326882 msec\nrounds: 199"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 195.5870699040094,
            "unit": "iter/sec",
            "range": "stddev: 0.0002971178868405416",
            "extra": "mean: 5.112812418994681 msec\nrounds: 179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "76b7dc365a3d17aa8ac7cf33d6c85eab0bef55bc",
          "message": "feat(seo): add google-site-verification meta tag and enable manual dependabot dispatch",
          "timestamp": "2026-11-15T04:38:06+03:00",
          "tree_id": "4ff3ec5d0e05b9d91ea56049c9eb3e829637d132",
          "url": "https://github.com/stormsia/maily/commit/76b7dc365a3d17aa8ac7cf33d6c85eab0bef55bc"
        },
        "date": 1794706727193,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 88101.76253445567,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017976274586902457",
            "extra": "mean: 11.350510718885001 usec\nrounds: 793"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 86237.73255489838,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011981427057918191",
            "extra": "mean: 11.595852191074325 usec\nrounds: 21291"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 100705.77414204927,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014988279143225573",
            "extra": "mean: 9.929917211990869 usec\nrounds: 30258"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 66653.88481396933,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019822170526424947",
            "extra": "mean: 15.002876468355824 usec\nrounds: 31668"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 564946.1133320765,
            "unit": "iter/sec",
            "range": "stddev: 3.63510227708768e-7",
            "extra": "mean: 1.7700803251870465 usec\nrounds: 32966"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5743.072267561628,
            "unit": "iter/sec",
            "range": "stddev: 0.000005776580210994938",
            "extra": "mean: 174.12283067518777 usec\nrounds: 3762"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128687.52337402618,
            "unit": "iter/sec",
            "range": "stddev: 9.769677578589828e-7",
            "extra": "mean: 7.77076109463644 usec\nrounds: 59015"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135961.51682037854,
            "unit": "iter/sec",
            "range": "stddev: 8.313199228625519e-7",
            "extra": "mean: 7.3550223871150235 usec\nrounds: 55255"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 277777.5547254267,
            "unit": "iter/sec",
            "range": "stddev: 6.231686385051067e-7",
            "extra": "mean: 3.600002890760791 usec\nrounds: 25253"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1691835.1370208312,
            "unit": "iter/sec",
            "range": "stddev: 5.257498462549845e-7",
            "extra": "mean: 591.0741408060064 nsec\nrounds: 34974"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 465.1366394773494,
            "unit": "iter/sec",
            "range": "stddev: 0.00032540122081849225",
            "extra": "mean: 2.149905888135688 msec\nrounds: 295"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 301.56724802618066,
            "unit": "iter/sec",
            "range": "stddev: 0.00019484650923396306",
            "extra": "mean: 3.316009966417788 msec\nrounds: 268"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 431.5663426091181,
            "unit": "iter/sec",
            "range": "stddev: 0.00029558365585306693",
            "extra": "mean: 2.317140845493895 msec\nrounds: 233"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 352.22209246631724,
            "unit": "iter/sec",
            "range": "stddev: 0.000480915848518823",
            "extra": "mean: 2.839117765151626 msec\nrounds: 264"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 260.6365744067491,
            "unit": "iter/sec",
            "range": "stddev: 0.0001928588435218936",
            "extra": "mean: 3.8367600643776156 msec\nrounds: 233"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "61deab0cfab313204f7e05ce19a8dd15311ea972",
          "message": "fix(site): resolve package.json merge conflicts and disable npm in dependabot",
          "timestamp": "2026-11-15T04:50:42+03:00",
          "tree_id": "1695f8ae12901dae6e042544a4a218009da04597",
          "url": "https://github.com/stormsia/maily/commit/61deab0cfab313204f7e05ce19a8dd15311ea972"
        },
        "date": 1794707484060,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 79491.64731299832,
            "unit": "iter/sec",
            "range": "stddev: 0.00000266438556787111",
            "extra": "mean: 12.579938066480125 usec\nrounds: 662"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 77711.2264697727,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020290369047674233",
            "extra": "mean: 12.868153617276517 usec\nrounds: 18149"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 82394.100054247,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020209684792737084",
            "extra": "mean: 12.136791339933508 usec\nrounds: 26143"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 54316.730487450564,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030201394577679056",
            "extra": "mean: 18.410533753150734 usec\nrounds: 27790"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 544342.2873892834,
            "unit": "iter/sec",
            "range": "stddev: 4.965364799912145e-7",
            "extra": "mean: 1.8370793950183324 usec\nrounds: 30745"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5608.956366651943,
            "unit": "iter/sec",
            "range": "stddev: 0.000007162410579889609",
            "extra": "mean: 178.2862861878372 usec\nrounds: 3620"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 89275.81156899451,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010927724881973812",
            "extra": "mean: 11.201242334573188 usec\nrounds: 47649"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 111963.39662545187,
            "unit": "iter/sec",
            "range": "stddev: 0.00000489332779085681",
            "extra": "mean: 8.931490381140124 usec\nrounds: 44392"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 249087.54940461545,
            "unit": "iter/sec",
            "range": "stddev: 7.602307516163707e-7",
            "extra": "mean: 4.014652688945161 usec\nrounds: 23132"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1532971.9565738647,
            "unit": "iter/sec",
            "range": "stddev: 3.3198890026573205e-7",
            "extra": "mean: 652.3276539480623 nsec\nrounds: 33337"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 298.98217313861846,
            "unit": "iter/sec",
            "range": "stddev: 0.0005351989776403344",
            "extra": "mean: 3.3446810206184616 msec\nrounds: 194"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 204.94433494690048,
            "unit": "iter/sec",
            "range": "stddev: 0.00070421445426422",
            "extra": "mean: 4.87937371022767 msec\nrounds: 176"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 278.5632450873411,
            "unit": "iter/sec",
            "range": "stddev: 0.0006717602423184909",
            "extra": "mean: 3.5898490473373785 msec\nrounds: 169"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 223.2573079137278,
            "unit": "iter/sec",
            "range": "stddev: 0.0009296851381351766",
            "extra": "mean: 4.479136693641513 msec\nrounds: 173"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 206.42982784155822,
            "unit": "iter/sec",
            "range": "stddev: 0.00014566607793482114",
            "extra": "mean: 4.844261173184397 msec\nrounds: 179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "93467f43ff0b4024ff9b1df01ea105939441dd59",
          "message": "refactor(Footer): improve code readability and formatting\n\n- Updated import statements to use double quotes for consistency.\n- Reformatted JSX elements for better readability by adding line breaks.\n- Adjusted text content for improved clarity and presentation.\n- Updated links to reflect changes in package names for PyPI.",
          "timestamp": "2026-11-15T04:52:41+03:00",
          "tree_id": "d23066e134f0b2ff8763f0dd62d738f9c0af9de3",
          "url": "https://github.com/stormsia/maily/commit/93467f43ff0b4024ff9b1df01ea105939441dd59"
        },
        "date": 1794707600376,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 90170.52346755666,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018538710977801987",
            "extra": "mean: 11.090098643597203 usec\nrounds: 811"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 87088.817979417,
            "unit": "iter/sec",
            "range": "stddev: 0.000001410488369465455",
            "extra": "mean: 11.482530400588798 usec\nrounds: 20345"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 100086.11952157653,
            "unit": "iter/sec",
            "range": "stddev: 0.000001605195445179295",
            "extra": "mean: 9.991395458032722 usec\nrounds: 30031"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 66910.05494452722,
            "unit": "iter/sec",
            "range": "stddev: 0.000001994326660970348",
            "extra": "mean: 14.945436837991913 usec\nrounds: 40974"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 563868.6162367322,
            "unit": "iter/sec",
            "range": "stddev: 3.456807409415757e-7",
            "extra": "mean: 1.7734627734276385 usec\nrounds: 34196"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6113.946595008262,
            "unit": "iter/sec",
            "range": "stddev: 0.000005402349057060882",
            "extra": "mean: 163.5604734945593 usec\nrounds: 3886"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 129396.49143258647,
            "unit": "iter/sec",
            "range": "stddev: 8.360761647270384e-7",
            "extra": "mean: 7.728184813426601 usec\nrounds: 57485"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 129634.90260726654,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015702698989469402",
            "extra": "mean: 7.713971931074264 usec\nrounds: 55720"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 272759.1864703059,
            "unit": "iter/sec",
            "range": "stddev: 6.178871310475664e-7",
            "extra": "mean: 3.6662376543232056 usec\nrounds: 26892"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1653367.1704362945,
            "unit": "iter/sec",
            "range": "stddev: 3.219743765671408e-7",
            "extra": "mean: 604.8263313079559 nsec\nrounds: 35585"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 464.5839023965835,
            "unit": "iter/sec",
            "range": "stddev: 0.0002618395351026522",
            "extra": "mean: 2.1524637311827655 msec\nrounds: 279"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 294.15182300509275,
            "unit": "iter/sec",
            "range": "stddev: 0.00024113039163507842",
            "extra": "mean: 3.399604971962682 msec\nrounds: 107"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 434.1552511660891,
            "unit": "iter/sec",
            "range": "stddev: 0.00013727988341856386",
            "extra": "mean: 2.3033235169081094 msec\nrounds: 207"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 348.13687629607466,
            "unit": "iter/sec",
            "range": "stddev: 0.0003460538849911252",
            "extra": "mean: 2.872433425149553 msec\nrounds: 167"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 258.4454500608922,
            "unit": "iter/sec",
            "range": "stddev: 0.0002935763061518016",
            "extra": "mean: 3.8692884698275423 msec\nrounds: 232"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "769a618663f74350d726348c92bce45c3092e676",
          "message": "ci(dependabot): configure multi-ecosystem scanning for pip, client, site npm, docker, and actions",
          "timestamp": "2026-11-15T04:57:21+03:00",
          "tree_id": "773a0d909952b236b6da429ccd87ad194e592d0f",
          "url": "https://github.com/stormsia/maily/commit/769a618663f74350d726348c92bce45c3092e676"
        },
        "date": 1794707882120,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 58909.18007964526,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031603395587232753",
            "extra": "mean: 16.975282946528864 usec\nrounds: 774"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58978.40880541935,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024518589102981077",
            "extra": "mean: 16.955357396961734 usec\nrounds: 16886"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71121.55569359862,
            "unit": "iter/sec",
            "range": "stddev: 0.000002208591408959208",
            "extra": "mean: 14.060434846337397 usec\nrounds: 27888"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47613.852347870954,
            "unit": "iter/sec",
            "range": "stddev: 0.000002736801945788792",
            "extra": "mean: 21.002291364578376 usec\nrounds: 27028"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 463314.64390492433,
            "unit": "iter/sec",
            "range": "stddev: 5.631214141703494e-7",
            "extra": "mean: 2.158360442855347 usec\nrounds: 36125"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4755.75054229269,
            "unit": "iter/sec",
            "range": "stddev: 0.0000066634397060868694",
            "extra": "mean: 210.27175229378454 usec\nrounds: 3270"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98717.3587329466,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010293734838253882",
            "extra": "mean: 10.129930671111577 usec\nrounds: 38642"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102479.57914970511,
            "unit": "iter/sec",
            "range": "stddev: 0.000005041813006457457",
            "extra": "mean: 9.758041634218376 usec\nrounds: 20512"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 213395.12908193027,
            "unit": "iter/sec",
            "range": "stddev: 9.158757755863491e-7",
            "extra": "mean: 4.6861425764599485 usec\nrounds: 15276"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1225078.6160269117,
            "unit": "iter/sec",
            "range": "stddev: 3.4728471450086283e-7",
            "extra": "mean: 816.2741451182368 nsec\nrounds: 39749"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 298.5784214486876,
            "unit": "iter/sec",
            "range": "stddev: 0.0005084021127575634",
            "extra": "mean: 3.349203854545315 msec\nrounds: 220"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 195.07590168990697,
            "unit": "iter/sec",
            "range": "stddev: 0.0005766483226315643",
            "extra": "mean: 5.1262098051947085 msec\nrounds: 154"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 272.41891563373235,
            "unit": "iter/sec",
            "range": "stddev: 0.0006288514304306554",
            "extra": "mean: 3.6708170490792993 msec\nrounds: 163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 241.13567539663316,
            "unit": "iter/sec",
            "range": "stddev: 0.0003762272355180389",
            "extra": "mean: 4.147042939022379 msec\nrounds: 164"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 196.1498933940711,
            "unit": "iter/sec",
            "range": "stddev: 0.00009364803275857211",
            "extra": "mean: 5.098141949998257 msec\nrounds: 180"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "879d89e60d8971f757018f9f197f90313a059b49",
          "message": "Merge pull request #46 from stormsia/dependabot/npm_and_yarn/site/site-dependencies-4172f7eaa5\n\ndeps(site): bump the site-dependencies group in /site with 4 updates",
          "timestamp": "2026-11-15T05:04:43+03:00",
          "tree_id": "4c09b253117298d3073eb9b93bd0296b70aa97fd",
          "url": "https://github.com/stormsia/maily/commit/879d89e60d8971f757018f9f197f90313a059b49"
        },
        "date": 1794708317094,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 102186.28573151011,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025368066216499434",
            "extra": "mean: 9.786049006883909 usec\nrounds: 755"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 104027.62062578998,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014461906775728786",
            "extra": "mean: 9.61283161130079 usec\nrounds: 24004"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 115500.0514372057,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014543715045898362",
            "extra": "mean: 8.65800480222014 usec\nrounds: 43313"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 76487.09063038585,
            "unit": "iter/sec",
            "range": "stddev: 0.000001874882778642307",
            "extra": "mean: 13.0741016785744 usec\nrounds: 36163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 736151.0650024707,
            "unit": "iter/sec",
            "range": "stddev: 3.6889917582819266e-7",
            "extra": "mean: 1.358416835268239 usec\nrounds: 30614"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7506.874369709385,
            "unit": "iter/sec",
            "range": "stddev: 0.000004596825138219743",
            "extra": "mean: 133.21123423019444 usec\nrounds: 4423"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 118859.48338960393,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011596240480789037",
            "extra": "mean: 8.413295864008989 usec\nrounds: 61775"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 153634.18943697566,
            "unit": "iter/sec",
            "range": "stddev: 9.502932479511948e-7",
            "extra": "mean: 6.508967851913088 usec\nrounds: 55742"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 333208.4623737451,
            "unit": "iter/sec",
            "range": "stddev: 9.32034721637601e-7",
            "extra": "mean: 3.0011242597984937 usec\nrounds: 24320"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1783066.7191389345,
            "unit": "iter/sec",
            "range": "stddev: 2.604583574057459e-7",
            "extra": "mean: 560.8315097053197 nsec\nrounds: 29705"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 479.43076881524934,
            "unit": "iter/sec",
            "range": "stddev: 0.00028410381723802694",
            "extra": "mean: 2.085806888179415 msec\nrounds: 313"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 308.8228285157339,
            "unit": "iter/sec",
            "range": "stddev: 0.00044915772658849645",
            "extra": "mean: 3.2381025871895743 msec\nrounds: 281"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 442.6093973576488,
            "unit": "iter/sec",
            "range": "stddev: 0.00028509140664478253",
            "extra": "mean: 2.2593284416687474 msec\nrounds: 240"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 376.92373834797814,
            "unit": "iter/sec",
            "range": "stddev: 0.0002690627037782376",
            "extra": "mean: 2.653056568904117 msec\nrounds: 283"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 273.37296881313375,
            "unit": "iter/sec",
            "range": "stddev: 0.000048260111690636403",
            "extra": "mean: 3.6580061457486597 msec\nrounds: 247"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "33cd667ca246a5c836ff3cc717a5e08388d557f3",
          "message": "ci(dependabot): separate uv.lock sync from universal auto-merge",
          "timestamp": "2026-11-15T05:06:17+03:00",
          "tree_id": "6ad0dfcf39b8e7e989fb4022587d9fd463bb93e9",
          "url": "https://github.com/stormsia/maily/commit/33cd667ca246a5c836ff3cc717a5e08388d557f3"
        },
        "date": 1794708419360,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 103777.30221182892,
            "unit": "iter/sec",
            "range": "stddev: 0.000002982196749314745",
            "extra": "mean: 9.636018461520734 usec\nrounds: 650"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 102915.75195035398,
            "unit": "iter/sec",
            "range": "stddev: 0.000001504740265216195",
            "extra": "mean: 9.716685551521742 usec\nrounds: 22646"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 114530.29145344227,
            "unit": "iter/sec",
            "range": "stddev: 0.000001508680784153596",
            "extra": "mean: 8.731314548400588 usec\nrounds: 30237"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 75291.92173833073,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022542423709794853",
            "extra": "mean: 13.281637351154302 usec\nrounds: 27801"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 741999.4384119506,
            "unit": "iter/sec",
            "range": "stddev: 4.100540629845045e-7",
            "extra": "mean: 1.3477099149026717 usec\nrounds: 28795"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7316.677569902274,
            "unit": "iter/sec",
            "range": "stddev: 0.000005338832796819866",
            "extra": "mean: 136.67405601055572 usec\nrounds: 3785"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 120058.10947799226,
            "unit": "iter/sec",
            "range": "stddev: 9.558292346733001e-7",
            "extra": "mean: 8.329299906086803 usec\nrounds: 56431"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 152703.31697966013,
            "unit": "iter/sec",
            "range": "stddev: 8.953761166168062e-7",
            "extra": "mean: 6.5486462231413 usec\nrounds: 50399"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 321439.3310031424,
            "unit": "iter/sec",
            "range": "stddev: 6.780384336348366e-7",
            "extra": "mean: 3.1110069725419627 usec\nrounds: 17784"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2073450.1863209463,
            "unit": "iter/sec",
            "range": "stddev: 2.7776094856034476e-7",
            "extra": "mean: 482.2879308108015 nsec\nrounds: 27392"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 461.10394746868116,
            "unit": "iter/sec",
            "range": "stddev: 0.00028757209864699475",
            "extra": "mean: 2.16870839100314 msec\nrounds: 289"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 302.1705490411574,
            "unit": "iter/sec",
            "range": "stddev: 0.0005675596656664617",
            "extra": "mean: 3.309389360323776 msec\nrounds: 247"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 411.1718984421013,
            "unit": "iter/sec",
            "range": "stddev: 0.00037183031352646696",
            "extra": "mean: 2.432072823529339 msec\nrounds: 187"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 350.4423902318584,
            "unit": "iter/sec",
            "range": "stddev: 0.0004909443969177012",
            "extra": "mean: 2.8535360671931946 msec\nrounds: 253"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 271.52791763392446,
            "unit": "iter/sec",
            "range": "stddev: 0.00011252236491474154",
            "extra": "mean: 3.6828625531913293 msec\nrounds: 235"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "sf_root@outlook.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "distinct": true,
          "id": "8321634e15bdacd5c109c7d52f2c8fe0f70d6918",
          "message": "ci(zizmor): scope job-level permissions in dependabot-autofix",
          "timestamp": "2026-11-15T05:07:33+03:00",
          "tree_id": "cee41de5aa18aa7549b8e732739e3d8e39132db0",
          "url": "https://github.com/stormsia/maily/commit/8321634e15bdacd5c109c7d52f2c8fe0f70d6918"
        },
        "date": 1794708495836,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 58858.46345386792,
            "unit": "iter/sec",
            "range": "stddev: 0.000003208354021480196",
            "extra": "mean: 16.989910054036322 usec\nrounds: 567"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57612.854007304086,
            "unit": "iter/sec",
            "range": "stddev: 0.000002713124910365351",
            "extra": "mean: 17.357237672572534 usec\nrounds: 15433"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71170.64620538823,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021393725457164468",
            "extra": "mean: 14.050736551051456 usec\nrounds: 28757"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47513.22644143825,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029251793991873195",
            "extra": "mean: 21.04677107610311 usec\nrounds: 26511"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 467727.5158153493,
            "unit": "iter/sec",
            "range": "stddev: 4.809165121215854e-7",
            "extra": "mean: 2.1379969452017074 usec\nrounds: 33063"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4676.200375184206,
            "unit": "iter/sec",
            "range": "stddev: 0.00000825014104091299",
            "extra": "mean: 213.84883447399488 usec\nrounds: 3214"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98682.50400128336,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010926354726430203",
            "extra": "mean: 10.133508569938547 usec\nrounds: 49242"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102421.59040291834,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013870145283842313",
            "extra": "mean: 9.763566412765902 usec\nrounds: 46083"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 211493.33731505804,
            "unit": "iter/sec",
            "range": "stddev: 8.438491211249259e-7",
            "extra": "mean: 4.728281338292549 usec\nrounds: 19457"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1217103.006909445,
            "unit": "iter/sec",
            "range": "stddev: 8.745326792743032e-7",
            "extra": "mean: 821.6231447322372 nsec\nrounds: 37866"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 295.90781328211835,
            "unit": "iter/sec",
            "range": "stddev: 0.0003770874496550188",
            "extra": "mean: 3.379430873785683 msec\nrounds: 206"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 193.26055174898272,
            "unit": "iter/sec",
            "range": "stddev: 0.0005482217404442379",
            "extra": "mean: 5.174361715053231 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 272.44566283903345,
            "unit": "iter/sec",
            "range": "stddev: 0.0004124043240227351",
            "extra": "mean: 3.6704566686048543 msec\nrounds: 172"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 237.91412385923644,
            "unit": "iter/sec",
            "range": "stddev: 0.00061987044032907",
            "extra": "mean: 4.203197287234856 msec\nrounds: 188"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 191.81813820962913,
            "unit": "iter/sec",
            "range": "stddev: 0.00032468009230145114",
            "extra": "mean: 5.213271327381702 msec\nrounds: 168"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "35adc7ce601091b08f9da07290c4f66ecf9bdf63",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-15T08:46:31Z",
          "url": "https://github.com/stormsia/maily/commit/35adc7ce601091b08f9da07290c4f66ecf9bdf63"
        },
        "date": 1794733091471,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 79346.75461689243,
            "unit": "iter/sec",
            "range": "stddev: 0.000002435084045356624",
            "extra": "mean: 12.60290990889634 usec\nrounds: 666"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 78373.04378709431,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018540253085651955",
            "extra": "mean: 12.759489126345121 usec\nrounds: 18163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 82826.974942598,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021531275811843103",
            "extra": "mean: 12.073361374033462 usec\nrounds: 26604"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 54984.727923525235,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027328845005434587",
            "extra": "mean: 18.186868204400984 usec\nrounds: 21116"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 524715.9069431393,
            "unit": "iter/sec",
            "range": "stddev: 4.3637142325342364e-7",
            "extra": "mean: 1.9057931859274946 usec\nrounds: 30583"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5454.214703637562,
            "unit": "iter/sec",
            "range": "stddev: 0.0000072678332919918975",
            "extra": "mean: 183.3444509129927 usec\nrounds: 3779"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 88594.31724303731,
            "unit": "iter/sec",
            "range": "stddev: 0.000001075340121741738",
            "extra": "mean: 11.287405683783751 usec\nrounds: 49334"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 114345.02381165895,
            "unit": "iter/sec",
            "range": "stddev: 9.653064892610787e-7",
            "extra": "mean: 8.74546146972805 usec\nrounds: 48105"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 250740.7047929233,
            "unit": "iter/sec",
            "range": "stddev: 5.978367194786924e-7",
            "extra": "mean: 3.9881837327762955 usec\nrounds: 23028"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1229936.5308002187,
            "unit": "iter/sec",
            "range": "stddev: 5.93454709085937e-7",
            "extra": "mean: 813.0500842587237 nsec\nrounds: 27234"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 319.29370529486374,
            "unit": "iter/sec",
            "range": "stddev: 0.0004441427576452088",
            "extra": "mean: 3.131912666666925 msec\nrounds: 219"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 216.73181400354184,
            "unit": "iter/sec",
            "range": "stddev: 0.0006263115095584142",
            "extra": "mean: 4.613997278607459 msec\nrounds: 201"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 288.48070578521924,
            "unit": "iter/sec",
            "range": "stddev: 0.0004402529496424249",
            "extra": "mean: 3.466436333334971 msec\nrounds: 171"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 255.60353959785647,
            "unit": "iter/sec",
            "range": "stddev: 0.000657620010834307",
            "extra": "mean: 3.9123088888882744 msec\nrounds: 189"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 206.77416342985276,
            "unit": "iter/sec",
            "range": "stddev: 0.0002492209209010104",
            "extra": "mean: 4.8361941521733955 msec\nrounds: 184"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "23012227ecbebad9365bf920a34975c9c1db8b86",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-16T08:57:37Z",
          "url": "https://github.com/stormsia/maily/commit/23012227ecbebad9365bf920a34975c9c1db8b86"
        },
        "date": 1794820430033,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 59203.73179717023,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035231500138130447",
            "extra": "mean: 16.890827142889616 usec\nrounds: 700"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59008.92253983612,
            "unit": "iter/sec",
            "range": "stddev: 0.00000264689845823887",
            "extra": "mean: 16.946589718273767 usec\nrounds: 16223"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 69398.9044047028,
            "unit": "iter/sec",
            "range": "stddev: 0.000002318988290374806",
            "extra": "mean: 14.40944937932241 usec\nrounds: 18125"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 46390.405735261826,
            "unit": "iter/sec",
            "range": "stddev: 0.000002836802196010742",
            "extra": "mean: 21.55618137307839 usec\nrounds: 26757"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 458924.7621330003,
            "unit": "iter/sec",
            "range": "stddev: 5.446015184345183e-7",
            "extra": "mean: 2.179006413496144 usec\nrounds: 31808"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4674.367113475202,
            "unit": "iter/sec",
            "range": "stddev: 0.00001809773754663378",
            "extra": "mean: 213.9327048398089 usec\nrounds: 2934"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97969.47263815001,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010316742353022087",
            "extra": "mean: 10.207261232215647 usec\nrounds: 52149"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102468.65045262434,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011408306635984139",
            "extra": "mean: 9.759082368927489 usec\nrounds: 49339"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 202371.4325985243,
            "unit": "iter/sec",
            "range": "stddev: 0.000001588773048457182",
            "extra": "mean: 4.941408909151004 usec\nrounds: 17757"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1178818.6818852231,
            "unit": "iter/sec",
            "range": "stddev: 4.166424208496474e-7",
            "extra": "mean: 848.3068815984085 nsec\nrounds: 38523"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 281.4165476501421,
            "unit": "iter/sec",
            "range": "stddev: 0.0004892912375263667",
            "extra": "mean: 3.5534513103444185 msec\nrounds: 203"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 198.1000493120585,
            "unit": "iter/sec",
            "range": "stddev: 0.000536300388248091",
            "extra": "mean: 5.0479543214284766 msec\nrounds: 168"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 259.9099635382183,
            "unit": "iter/sec",
            "range": "stddev: 0.0005492742108411194",
            "extra": "mean: 3.8474862078650394 msec\nrounds: 178"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 231.53139789052472,
            "unit": "iter/sec",
            "range": "stddev: 0.0005896451405756903",
            "extra": "mean: 4.319068640845123 msec\nrounds: 142"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 172.5763339201466,
            "unit": "iter/sec",
            "range": "stddev: 0.0012781697175560716",
            "extra": "mean: 5.794537276836079 msec\nrounds: 177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "275f848553c7ac4729c84e1cce15f41900fe11ed",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-17T02:45:32Z",
          "url": "https://github.com/stormsia/maily/commit/275f848553c7ac4729c84e1cce15f41900fe11ed"
        },
        "date": 1794911058366,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 88540.97382877415,
            "unit": "iter/sec",
            "range": "stddev: 0.000002050586411809478",
            "extra": "mean: 11.294206024138157 usec\nrounds: 830"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 84063.25104112638,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021925616440146716",
            "extra": "mean: 11.895804499766117 usec\nrounds: 20890"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 95282.56306305288,
            "unit": "iter/sec",
            "range": "stddev: 0.000002703766077256606",
            "extra": "mean: 10.495099710303277 usec\nrounds: 28994"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 65388.044068936426,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030104985514338665",
            "extra": "mean: 15.293315685444474 usec\nrounds: 40458"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 551998.0506878351,
            "unit": "iter/sec",
            "range": "stddev: 5.109242859928638e-7",
            "extra": "mean: 1.8116006003171887 usec\nrounds: 31983"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6066.380221420526,
            "unit": "iter/sec",
            "range": "stddev: 0.00001667428345229525",
            "extra": "mean: 164.84294810090822 usec\nrounds: 3449"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 129682.26702159164,
            "unit": "iter/sec",
            "range": "stddev: 7.526213081138503e-7",
            "extra": "mean: 7.711154523798565 usec\nrounds: 57551"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 136199.91259708273,
            "unit": "iter/sec",
            "range": "stddev: 8.107788427489262e-7",
            "extra": "mean: 7.342148617659385 usec\nrounds: 57584"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 277628.62192083604,
            "unit": "iter/sec",
            "range": "stddev: 5.46313977056766e-7",
            "extra": "mean: 3.6019340984415624 usec\nrounds: 25356"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1699976.512456369,
            "unit": "iter/sec",
            "range": "stddev: 2.8519111950239235e-7",
            "extra": "mean: 588.2434214076624 nsec\nrounds: 34278"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 444.17332302228795,
            "unit": "iter/sec",
            "range": "stddev: 0.0005224586512250199",
            "extra": "mean: 2.2513733899994293 msec\nrounds: 300"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 277.4944293430444,
            "unit": "iter/sec",
            "range": "stddev: 0.0007880326174770589",
            "extra": "mean: 3.603675945378274 msec\nrounds: 238"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 384.0087056820087,
            "unit": "iter/sec",
            "range": "stddev: 0.0004664605634618468",
            "extra": "mean: 2.604107628820487 msec\nrounds: 229"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 354.372830977249,
            "unit": "iter/sec",
            "range": "stddev: 0.00040492597112207565",
            "extra": "mean: 2.8218867604559694 msec\nrounds: 263"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 262.51059265449516,
            "unit": "iter/sec",
            "range": "stddev: 0.0001398239903412227",
            "extra": "mean: 3.8093700901287275 msec\nrounds: 233"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "4fd272ebb696e09e42636dd833a8551bfba9ab08",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-18T02:43:52Z",
          "url": "https://github.com/stormsia/maily/commit/4fd272ebb696e09e42636dd833a8551bfba9ab08"
        },
        "date": 1794995686259,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 59899.93083772433,
            "unit": "iter/sec",
            "range": "stddev: 0.000002930950781993448",
            "extra": "mean: 16.694510093995145 usec\nrounds: 743"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58172.44949303504,
            "unit": "iter/sec",
            "range": "stddev: 0.000002700897223036442",
            "extra": "mean: 17.19026805154095 usec\nrounds: 16993"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71116.8380587846,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021980373660758736",
            "extra": "mean: 14.061367564927563 usec\nrounds: 29203"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47568.721832444375,
            "unit": "iter/sec",
            "range": "stddev: 0.000002702554904286452",
            "extra": "mean: 21.022217151900588 usec\nrounds: 32323"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 459074.9027746631,
            "unit": "iter/sec",
            "range": "stddev: 6.13885308758299e-7",
            "extra": "mean: 2.178293768524414 usec\nrounds: 32866"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4739.664015478583,
            "unit": "iter/sec",
            "range": "stddev: 0.000007736691162624202",
            "extra": "mean: 210.9854193745052 usec\nrounds: 3324"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97986.82747848953,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012580074676072976",
            "extra": "mean: 10.205453383206267 usec\nrounds: 52095"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102697.99938854916,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013346048497359137",
            "extra": "mean: 9.737288028529017 usec\nrounds: 51238"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 212239.35346362795,
            "unit": "iter/sec",
            "range": "stddev: 7.753423917348672e-7",
            "extra": "mean: 4.711661544763294 usec\nrounds: 24405"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1214026.4008724934,
            "unit": "iter/sec",
            "range": "stddev: 3.803357338521478e-7",
            "extra": "mean: 823.7053158657196 nsec\nrounds: 38733"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 298.7480264254726,
            "unit": "iter/sec",
            "range": "stddev: 0.00041213078646604336",
            "extra": "mean: 3.3473024473668476 msec\nrounds: 228"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 199.16353803563183,
            "unit": "iter/sec",
            "range": "stddev: 0.0005698854864149244",
            "extra": "mean: 5.020999375001526 msec\nrounds: 176"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 277.0438882309871,
            "unit": "iter/sec",
            "range": "stddev: 0.00045248325938656875",
            "extra": "mean: 3.609536403727642 msec\nrounds: 161"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 234.8224088414516,
            "unit": "iter/sec",
            "range": "stddev: 0.0005715611758394184",
            "extra": "mean: 4.2585373556711295 msec\nrounds: 194"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 194.1062121653419,
            "unit": "iter/sec",
            "range": "stddev: 0.0002558375388798925",
            "extra": "mean: 5.151818629834415 msec\nrounds: 181"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "1b3038e24870a7a886d6c884589abfd92863d75d",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-19T09:48:58Z",
          "url": "https://github.com/stormsia/maily/commit/1b3038e24870a7a886d6c884589abfd92863d75d"
        },
        "date": 1795082445175,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60338.1070792597,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027572997697517525",
            "extra": "mean: 16.5732743104852 usec\nrounds: 689"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59444.77612852328,
            "unit": "iter/sec",
            "range": "stddev: 0.000003261506846428154",
            "extra": "mean: 16.82233604241251 usec\nrounds: 14150"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71261.166848274,
            "unit": "iter/sec",
            "range": "stddev: 0.000002359876607576411",
            "extra": "mean: 14.032888377047684 usec\nrounds: 23445"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47799.30690016748,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027883339922490007",
            "extra": "mean: 20.920805443655844 usec\nrounds: 28547"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 456360.5085020065,
            "unit": "iter/sec",
            "range": "stddev: 5.510086847835039e-7",
            "extra": "mean: 2.1912500783261866 usec\nrounds: 31910"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4695.160046531652,
            "unit": "iter/sec",
            "range": "stddev: 0.00000968746882727893",
            "extra": "mean: 212.9852848655728 usec\nrounds: 3198"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98522.31993834254,
            "unit": "iter/sec",
            "range": "stddev: 0.000002468021316090055",
            "extra": "mean: 10.149984294176408 usec\nrounds: 47371"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103479.40429746937,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010857645058918579",
            "extra": "mean: 9.663758762326538 usec\nrounds: 50158"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 212636.56253347,
            "unit": "iter/sec",
            "range": "stddev: 8.747778360775229e-7",
            "extra": "mean: 4.702860073006472 usec\nrounds: 25206"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1236107.7792604733,
            "unit": "iter/sec",
            "range": "stddev: 4.2565656234509386e-7",
            "extra": "mean: 808.9909446231868 nsec\nrounds: 35559"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 220.87467581098758,
            "unit": "iter/sec",
            "range": "stddev: 0.000872072361163242",
            "extra": "mean: 4.527454296552064 msec\nrounds: 145"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 143.660863056885,
            "unit": "iter/sec",
            "range": "stddev: 0.0017307357609301875",
            "extra": "mean: 6.9608380370374965 msec\nrounds: 135"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 205.53558531639035,
            "unit": "iter/sec",
            "range": "stddev: 0.0009009914643173303",
            "extra": "mean: 4.865337544642959 msec\nrounds: 112"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 190.32338504769234,
            "unit": "iter/sec",
            "range": "stddev: 0.0008598418510886835",
            "extra": "mean: 5.254215081081151 msec\nrounds: 148"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 183.83949708867863,
            "unit": "iter/sec",
            "range": "stddev: 0.00023755368458840945",
            "extra": "mean: 5.439527499999797 msec\nrounds: 178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "2d9dfd5772df4ab15921a5f03ed97d04fdd797d5",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-20T08:21:37Z",
          "url": "https://github.com/stormsia/maily/commit/2d9dfd5772df4ab15921a5f03ed97d04fdd797d5"
        },
        "date": 1795168216089,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 81102.09285509792,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036216462405254503",
            "extra": "mean: 12.330138037086943 usec\nrounds: 652"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 79216.35953705157,
            "unit": "iter/sec",
            "range": "stddev: 0.000001927171995844886",
            "extra": "mean: 12.623655086450592 usec\nrounds: 18451"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 85776.07113424299,
            "unit": "iter/sec",
            "range": "stddev: 0.000002076656001552318",
            "extra": "mean: 11.658263042089676 usec\nrounds: 27718"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 54126.29103252053,
            "unit": "iter/sec",
            "range": "stddev: 0.000005890680573473946",
            "extra": "mean: 18.475309889590868 usec\nrounds: 31437"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 549964.6730446281,
            "unit": "iter/sec",
            "range": "stddev: 4.1926424480620845e-7",
            "extra": "mean: 1.818298609006933 usec\nrounds: 30123"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5695.348687716547,
            "unit": "iter/sec",
            "range": "stddev: 0.000007264865899927678",
            "extra": "mean: 175.58187475979335 usec\nrounds: 3641"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 92275.83116617445,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011509006540194986",
            "extra": "mean: 10.837073883400251 usec\nrounds: 49145"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 115187.91168261884,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019085672823895855",
            "extra": "mean: 8.681466530579474 usec\nrounds: 48492"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 256802.56852894634,
            "unit": "iter/sec",
            "range": "stddev: 7.368314536981362e-7",
            "extra": "mean: 3.8940420484434584 usec\nrounds: 23140"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1549512.4380627258,
            "unit": "iter/sec",
            "range": "stddev: 4.2204771554540093e-7",
            "extra": "mean: 645.3642935904713 nsec\nrounds: 30846"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 316.8363310752405,
            "unit": "iter/sec",
            "range": "stddev: 0.0005417813046752199",
            "extra": "mean: 3.156203698629895 msec\nrounds: 219"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 222.3967648514427,
            "unit": "iter/sec",
            "range": "stddev: 0.00025097685696832397",
            "extra": "mean: 4.496468285714423 msec\nrounds: 182"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 299.8298961081274,
            "unit": "iter/sec",
            "range": "stddev: 0.0004890786008824682",
            "extra": "mean: 3.3352244488634013 msec\nrounds: 176"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 250.58881534306548,
            "unit": "iter/sec",
            "range": "stddev: 0.0005774427183891621",
            "extra": "mean: 3.9906010913973256 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 211.73819353101055,
            "unit": "iter/sec",
            "range": "stddev: 0.00020991363874818498",
            "extra": "mean: 4.722813505318505 msec\nrounds: 188"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bece65c9daa7982ac773ade2dcc635c04be38dc5",
          "message": "deps(site): bump lucide-react from 1.73.0 to 1.75.0 in /site in the site-dependencies group (#48)\n\nBumps the site-dependencies group in /site with 1 update:\n[lucide-react](https://github.com/lucide-icons/lucide/tree/HEAD/packages/lucide-react).\n\nUpdates `lucide-react` from 1.73.0 to 1.75.0\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/lucide-icons/lucide/releases\">lucide-react's\nreleases</a>.</em></p>\n<blockquote>\n<h2>Version 1.75.0</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>fix(icons): changed <code>spray-can</code> icon by <a\nhref=\"https://github.com/karsa-mistmere\"><code>@​karsa-mistmere</code></a>\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5248\">lucide-icons/lucide#5248</a></li>\n<li>fix(lucide): return string[] from getClassNames to prevent character\nspreading by <a\nhref=\"https://github.com/klnmurthi12345\"><code>@​klnmurthi12345</code></a>\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5242\">lucide-icons/lucide#5242</a></li>\n<li>fix(shared): token-based deduplication in mergeClasses by <a\nhref=\"https://github.com/klnmurthi12345\"><code>@​klnmurthi12345</code></a>\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5240\">lucide-icons/lucide#5240</a></li>\n<li>fix(shared): handle nullish input, undefined values, and prototypes\nsafely in hasA11yProp by <a\nhref=\"https://github.com/grzdev\"><code>@​grzdev</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5208\">lucide-icons/lucide#5208</a></li>\n<li>feat(docs|site): Add MCP waitlist page by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5249\">lucide-icons/lucide#5249</a></li>\n<li>feat(icons): added <code>jacket</code> icon by <a\nhref=\"https://github.com/Flaig82\"><code>@​Flaig82</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/3803\">lucide-icons/lucide#3803</a></li>\n<li>feat(icons): added <code>paint-gun</code> icon by <a\nhref=\"https://github.com/abdul-karim-mia\"><code>@​abdul-karim-mia</code></a>\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5225\">lucide-icons/lucide#5225</a></li>\n</ul>\n<h2>New Contributors</h2>\n<ul>\n<li><a\nhref=\"https://github.com/klnmurthi12345\"><code>@​klnmurthi12345</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5242\">lucide-icons/lucide#5242</a></li>\n<li><a\nhref=\"https://github.com/abdul-karim-mia\"><code>@​abdul-karim-mia</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5225\">lucide-icons/lucide#5225</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a\nhref=\"https://github.com/lucide-icons/lucide/compare/1.74.0...1.75.0\">https://github.com/lucide-icons/lucide/compare/1.74.0...1.75.0</a></p>\n<h2>Version 1.74.0</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>chore(deps-dev): bump the svelte-deps group with 4 updates by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5221\">lucide-icons/lucide#5221</a></li>\n<li>chore(deps-dev): bump <code>@​vitejs/plugin-react</code> from 6.1.2\nto 6.3.0 in the react-deps group by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5218\">lucide-icons/lucide#5218</a></li>\n<li>chore(deps): bump the vue-deps group across 1 directory with 2\nupdates by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5220\">lucide-icons/lucide#5220</a></li>\n<li>feat(icons): moved to <code>axis</code> from <code>centerline</code>\nby <a\nhref=\"https://github.com/karsa-mistmere\"><code>@​karsa-mistmere</code></a>\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5219\">lucide-icons/lucide#5219</a></li>\n<li>fix(lucide-static): add icon aliases to the SVG sprite by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5200\">lucide-icons/lucide#5200</a></li>\n<li>chore(deps-dev): bump the solid-deps group across 1 directory with 3\nupdates by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5222\">lucide-icons/lucide#5222</a></li>\n<li>feat(icons): added <code>naira</code> icon by <a\nhref=\"https://github.com/adshine\"><code>@​adshine</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/3739\">lucide-icons/lucide#3739</a></li>\n<li>feat(icons): renamed <code>naira</code> to\n<code>nigerian-naira</code> by <a\nhref=\"https://github.com/karsa-mistmere\"><code>@​karsa-mistmere</code></a>\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5226\">lucide-icons/lucide#5226</a></li>\n<li>fix(icons): changed <code>loader-pinwheel</code> icon by <a\nhref=\"https://github.com/jguddas\"><code>@​jguddas</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5217\">lucide-icons/lucide#5217</a></li>\n<li>chore(deps-dev): bump the astro-deps group across 1 directory with 2\nupdates by <a\nhref=\"https://github.com/dependabot\"><code>@​dependabot</code></a>[bot]\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5223\">lucide-icons/lucide#5223</a></li>\n<li>feat(categories): add AI category by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5229\">lucide-icons/lucide#5229</a></li>\n<li>feat(categories): add Logistics category by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5231\">lucide-icons/lucide#5231</a></li>\n<li>feat(categories): add Education category by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5230\">lucide-icons/lucide#5230</a></li>\n<li>chore(categories): remove Seasons category by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5232\">lucide-icons/lucide#5232</a></li>\n<li>chore(deps): Update depedencies by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5228\">lucide-icons/lucide#5228</a></li>\n<li>feat(lab): added <code>airplane-small</code> icon by <a\nhref=\"https://github.com/roygommer\"><code>@​roygommer</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/3833\">lucide-icons/lucide#3833</a></li>\n<li>perf(site): cache related icon names and reuse search indexes by <a\nhref=\"https://github.com/RentnerKev\"><code>@​RentnerKev</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5123\">lucide-icons/lucide#5123</a></li>\n<li>feat(icons): added <code>stroke-width</code> icon by <a\nhref=\"https://github.com/surfinzap\"><code>@​surfinzap</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5234\">lucide-icons/lucide#5234</a></li>\n<li>feat(icons): added <code>doghouse</code> icon by <a\nhref=\"https://github.com/jarbasaraujojr\"><code>@​jarbasaraujojr</code></a>\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/3907\">lucide-icons/lucide#3907</a></li>\n<li>feat(icons): added <code>cinema</code> icon by <a\nhref=\"https://github.com/tectonicpluto\"><code>@​tectonicpluto</code></a>\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/4252\">lucide-icons/lucide#4252</a></li>\n<li>feat(icons): added <code>bot-check</code>, <code>bot-minus</code>,\n<code>bot-plus</code> and 1 more icons by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5233\">lucide-icons/lucide#5233</a></li>\n<li>feat(icons): added <code>hand-truck</code> icon by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5227\">lucide-icons/lucide#5227</a></li>\n<li>feat(icons): added <code>circle-bounce</code> icon by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5205\">lucide-icons/lucide#5205</a></li>\n<li>feat(icons): added <code>warehouse-waves</code> icon by <a\nhref=\"https://github.com/Carl-Lambert\"><code>@​Carl-Lambert</code></a>\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5175\">lucide-icons/lucide#5175</a></li>\n<li>feat(icons): added <code>circle-person-arms-spread</code> icon by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5201\">lucide-icons/lucide#5201</a></li>\n<li>feat(icons): added <code>house-arrow-left</code>,\n<code>house-arrow-right</code> icons by <a\nhref=\"https://github.com/ericfennis\"><code>@​ericfennis</code></a> in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5032\">lucide-icons/lucide#5032</a></li>\n<li>fix(metadata): update doghouse.json by <a\nhref=\"https://github.com/karsa-mistmere\"><code>@​karsa-mistmere</code></a>\nin <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5246\">lucide-icons/lucide#5246</a></li>\n</ul>\n<h2>New Contributors</h2>\n<ul>\n<li><a href=\"https://github.com/adshine\"><code>@​adshine</code></a> made\ntheir first contribution in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/3739\">lucide-icons/lucide#3739</a></li>\n<li><a\nhref=\"https://github.com/RentnerKev\"><code>@​RentnerKev</code></a> made\ntheir first contribution in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5123\">lucide-icons/lucide#5123</a></li>\n<li><a href=\"https://github.com/surfinzap\"><code>@​surfinzap</code></a>\nmade their first contribution in <a\nhref=\"https://redirect.github.com/lucide-icons/lucide/pull/5234\">lucide-icons/lucide#5234</a></li>\n</ul>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/lucide-icons/lucide/commit/160b6ea78784152aa5a39f282cec3fcd4d937c18\"><code>160b6ea</code></a>\nchore(deps-dev): bump <code>@​vitejs/plugin-react</code> (<a\nhref=\"https://github.com/lucide-icons/lucide/tree/HEAD/packages/lucide-react/issues/5218\">#5218</a>)</li>\n<li>See full diff in <a\nhref=\"https://github.com/lucide-icons/lucide/commits/1.75.0/packages/lucide-react\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\n\n[![Dependabot compatibility\nscore](https://dependabot-badges.githubapp.com/badges/compatibility_score?dependency-name=lucide-react&package-manager=npm_and_yarn&previous-version=1.73.0&new-version=1.75.0)](https://docs.github.com/en/github/managing-security-vulnerabilities/about-dependabot-security-updates#about-compatibility-scores)\n\nDependabot will resolve any conflicts with this PR as long as you don't\nalter it yourself. You can also trigger a rebase manually by commenting\n`@dependabot rebase`.\n\n[//]: # (dependabot-automerge-start)\n[//]: # (dependabot-automerge-end)\n\n---\n\n<details>\n<summary>Dependabot commands and options</summary>\n<br />\n\nYou can trigger Dependabot actions by commenting on this PR:\n- `@dependabot rebase` will rebase this PR\n- `@dependabot recreate` will recreate this PR, overwriting any edits\nthat have been made to it\n- `@dependabot show <dependency name> ignore conditions` will show all\nof the ignore conditions of the specified dependency\n- `@dependabot ignore <dependency name> major version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's major version (unless you unignore this specific\ndependency's major version or upgrade to it yourself)\n- `@dependabot ignore <dependency name> minor version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's minor version (unless you unignore this specific\ndependency's minor version or upgrade to it yourself)\n- `@dependabot ignore <dependency name>` will close this group update PR\nand stop Dependabot creating any more for the specific dependency\n(unless you unignore this specific dependency or upgrade to it yourself)\n- `@dependabot unignore <dependency name>` will remove all of the ignore\nconditions of the specified dependency\n- `@dependabot unignore <dependency name> <ignore condition>` will\nremove the ignore condition of the specified dependency and ignore\nconditions\n\n\n</details>\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-21T09:23:37Z",
          "url": "https://github.com/stormsia/maily/commit/bece65c9daa7982ac773ade2dcc635c04be38dc5"
        },
        "date": 1795253132880,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60118.56362265559,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027985509283592996",
            "extra": "mean: 16.633797278934846 usec\nrounds: 735"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59408.13524268723,
            "unit": "iter/sec",
            "range": "stddev: 0.000002708251975623579",
            "extra": "mean: 16.832711478233 usec\nrounds: 10533"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 69754.86696905376,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024095004223165383",
            "extra": "mean: 14.335917240637025 usec\nrounds: 26861"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 46793.44889667506,
            "unit": "iter/sec",
            "range": "stddev: 0.000003035777432452887",
            "extra": "mean: 21.37051282986443 usec\nrounds: 32931"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 458379.1955770176,
            "unit": "iter/sec",
            "range": "stddev: 5.047529428470848e-7",
            "extra": "mean: 2.181599884220702 usec\nrounds: 32823"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4725.608591318014,
            "unit": "iter/sec",
            "range": "stddev: 0.000009185805197711195",
            "extra": "mean: 211.61295538467164 usec\nrounds: 3250"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98358.34935843821,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012185335938383467",
            "extra": "mean: 10.166905062180259 usec\nrounds: 52013"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 100946.04149159284,
            "unit": "iter/sec",
            "range": "stddev: 0.000004824019179351729",
            "extra": "mean: 9.906282457676003 usec\nrounds: 44481"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 217007.89845476564,
            "unit": "iter/sec",
            "range": "stddev: 9.070348163998936e-7",
            "extra": "mean: 4.6081272023766715 usec\nrounds: 24292"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1223636.0388156245,
            "unit": "iter/sec",
            "range": "stddev: 3.914615708626889e-7",
            "extra": "mean: 817.2364725118056 nsec\nrounds: 37738"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 300.8081544396931,
            "unit": "iter/sec",
            "range": "stddev: 0.0004354350601877831",
            "extra": "mean: 3.3243779639640154 msec\nrounds: 222"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 194.18692061550493,
            "unit": "iter/sec",
            "range": "stddev: 0.0006530023786215084",
            "extra": "mean: 5.149677418182173 msec\nrounds: 165"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 280.2618850969006,
            "unit": "iter/sec",
            "range": "stddev: 0.0005038486795134013",
            "extra": "mean: 3.568091321637439 msec\nrounds: 171"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 222.14423556537412,
            "unit": "iter/sec",
            "range": "stddev: 0.0006993910551359538",
            "extra": "mean: 4.501579784210575 msec\nrounds: 190"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 184.1059106345987,
            "unit": "iter/sec",
            "range": "stddev: 0.0006031758452212856",
            "extra": "mean: 5.431656140495859 msec\nrounds: 121"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "543ae65903fd55842ac4672a79b74bb9dfb036f1",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-22T07:44:04Z",
          "url": "https://github.com/stormsia/maily/commit/543ae65903fd55842ac4672a79b74bb9dfb036f1"
        },
        "date": 1795339892025,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 59860.656891601444,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027551493353535406",
            "extra": "mean: 16.705463186126543 usec\nrounds: 747"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59806.17441985469,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027610179186351717",
            "extra": "mean: 16.720681596848905 usec\nrounds: 16633"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71820.03137056071,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022498047746214437",
            "extra": "mean: 13.923692052436273 usec\nrounds: 23202"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48077.758960514846,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028515113600775898",
            "extra": "mean: 20.7996383696103 usec\nrounds: 32630"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 457310.44826855534,
            "unit": "iter/sec",
            "range": "stddev: 5.209824174986261e-7",
            "extra": "mean: 2.186698344168928 usec\nrounds: 32673"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4779.496886125142,
            "unit": "iter/sec",
            "range": "stddev: 0.00000762237755826828",
            "extra": "mean: 209.22704289294458 usec\nrounds: 3194"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97179.14208912147,
            "unit": "iter/sec",
            "range": "stddev: 0.000001134999362533785",
            "extra": "mean: 10.290274008417525 usec\nrounds: 52013"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103168.53602984486,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012468227585952817",
            "extra": "mean: 9.69287767843015 usec\nrounds: 45642"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 211481.18939267742,
            "unit": "iter/sec",
            "range": "stddev: 8.858611390353946e-7",
            "extra": "mean: 4.728552940674095 usec\nrounds: 24688"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1224560.6894655547,
            "unit": "iter/sec",
            "range": "stddev: 4.098760254154448e-7",
            "extra": "mean: 816.6193873465255 nsec\nrounds: 39531"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 295.7031333557462,
            "unit": "iter/sec",
            "range": "stddev: 0.00044431809586038823",
            "extra": "mean: 3.381770049751039 msec\nrounds: 201"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 193.5358886512481,
            "unit": "iter/sec",
            "range": "stddev: 0.0005658208581399506",
            "extra": "mean: 5.167000327272639 msec\nrounds: 165"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 282.5416765989389,
            "unit": "iter/sec",
            "range": "stddev: 0.0004562981907703798",
            "extra": "mean: 3.5393008636367504 msec\nrounds: 176"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 239.27114539679147,
            "unit": "iter/sec",
            "range": "stddev: 0.0005395869226809403",
            "extra": "mean: 4.179358937500241 msec\nrounds: 176"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 190.87054473491875,
            "unit": "iter/sec",
            "range": "stddev: 0.0003709974577917624",
            "extra": "mean: 5.239153067796821 msec\nrounds: 177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "19480f50c93b8c15cc08ffea3a819db6ba6bd646",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-23T02:11:36Z",
          "url": "https://github.com/stormsia/maily/commit/19480f50c93b8c15cc08ffea3a819db6ba6bd646"
        },
        "date": 1795429773195,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 102753.87624396868,
            "unit": "iter/sec",
            "range": "stddev: 0.000002109928017212772",
            "extra": "mean: 9.731992957868552 usec\nrounds: 852"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 102209.22306203928,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014715016786456188",
            "extra": "mean: 9.783852866125564 usec\nrounds: 22714"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 115479.16841749588,
            "unit": "iter/sec",
            "range": "stddev: 0.000001474978185458385",
            "extra": "mean: 8.659570498331483 usec\nrounds: 27334"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 76526.41616832123,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019561994618088805",
            "extra": "mean: 13.067383134739801 usec\nrounds: 36833"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 733331.8454516476,
            "unit": "iter/sec",
            "range": "stddev: 3.688613926137762e-7",
            "extra": "mean: 1.36363913036412 usec\nrounds: 24513"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7432.744758401563,
            "unit": "iter/sec",
            "range": "stddev: 0.0000044485372077426885",
            "extra": "mean: 134.53980090862873 usec\nrounds: 3963"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 119990.65807914817,
            "unit": "iter/sec",
            "range": "stddev: 9.364129283374395e-7",
            "extra": "mean: 8.333982128345196 usec\nrounds: 55283"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 152840.7347019333,
            "unit": "iter/sec",
            "range": "stddev: 9.188845806907169e-7",
            "extra": "mean: 6.542758394548275 usec\nrounds: 50628"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 311479.90988025226,
            "unit": "iter/sec",
            "range": "stddev: 8.225784238185796e-7",
            "extra": "mean: 3.2104799323476354 usec\nrounds: 23670"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1766854.751989682,
            "unit": "iter/sec",
            "range": "stddev: 3.840491746920027e-7",
            "extra": "mean: 565.9774799676571 nsec\nrounds: 29396"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 461.37044737004095,
            "unit": "iter/sec",
            "range": "stddev: 0.0003799453006340542",
            "extra": "mean: 2.167455687073846 msec\nrounds: 294"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 302.4984303844384,
            "unit": "iter/sec",
            "range": "stddev: 0.0003678055915399407",
            "extra": "mean: 3.3058022771527202 msec\nrounds: 267"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 421.7172300647457,
            "unit": "iter/sec",
            "range": "stddev: 0.0002616861215342262",
            "extra": "mean: 2.3712571569496257 msec\nrounds: 223"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 358.0112957087997,
            "unit": "iter/sec",
            "range": "stddev: 0.00040692480735246924",
            "extra": "mean: 2.793207957363957 msec\nrounds: 258"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 271.2310292203491,
            "unit": "iter/sec",
            "range": "stddev: 0.0001392094301326748",
            "extra": "mean: 3.686893799999543 msec\nrounds: 240"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "bde07bfb6995df5bc04cc258b19ceea582cbb8dd",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-24T08:09:18Z",
          "url": "https://github.com/stormsia/maily/commit/bde07bfb6995df5bc04cc258b19ceea582cbb8dd"
        },
        "date": 1795522297011,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 86718.34516167281,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018099669131267235",
            "extra": "mean: 11.531585365653093 usec\nrounds: 820"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 83957.34773881368,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011069089957861174",
            "extra": "mean: 11.910809797266829 usec\nrounds: 20720"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 100755.06401052083,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015816152407383131",
            "extra": "mean: 9.925059448084715 usec\nrounds: 28916"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 64598.68941319995,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019390040196423515",
            "extra": "mean: 15.480190218776515 usec\nrounds: 39218"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 580582.8792862484,
            "unit": "iter/sec",
            "range": "stddev: 3.504509151684049e-7",
            "extra": "mean: 1.7224069735390248 usec\nrounds: 32179"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6123.501870778625,
            "unit": "iter/sec",
            "range": "stddev: 0.000005751050171040089",
            "extra": "mean: 163.30524936589043 usec\nrounds: 3942"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 126267.06874597062,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024998320807072184",
            "extra": "mean: 7.919721348816942 usec\nrounds: 59221"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135793.94772605447,
            "unit": "iter/sec",
            "range": "stddev: 9.013414998842264e-7",
            "extra": "mean: 7.364098450229622 usec\nrounds: 52524"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 270817.25728585356,
            "unit": "iter/sec",
            "range": "stddev: 6.627133302581431e-7",
            "extra": "mean: 3.6925268722608697 usec\nrounds: 25063"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1677135.3522901533,
            "unit": "iter/sec",
            "range": "stddev: 3.4204312664937926e-7",
            "extra": "mean: 596.2547975835613 nsec\nrounds: 36060"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 477.41323188568623,
            "unit": "iter/sec",
            "range": "stddev: 0.0002392030220115417",
            "extra": "mean: 2.094621458333279 msec\nrounds: 288"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 298.9922009006953,
            "unit": "iter/sec",
            "range": "stddev: 0.0003521754649956334",
            "extra": "mean: 3.34456884489817 msec\nrounds: 245"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 378.24837279402624,
            "unit": "iter/sec",
            "range": "stddev: 0.0008814359220070897",
            "extra": "mean: 2.6437655041666135 msec\nrounds: 240"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 356.78345805458036,
            "unit": "iter/sec",
            "range": "stddev: 0.0004339074668731376",
            "extra": "mean: 2.8028205271978193 msec\nrounds: 239"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 260.82173336105376,
            "unit": "iter/sec",
            "range": "stddev: 0.0001792739878032608",
            "extra": "mean: 3.834036324786274 msec\nrounds: 234"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "99b3bc2718b37425a23bd5a5e77a34bc1398a18d",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-25T03:21:03Z",
          "url": "https://github.com/stormsia/maily/commit/99b3bc2718b37425a23bd5a5e77a34bc1398a18d"
        },
        "date": 1795604385305,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60947.09231241143,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030859857233086073",
            "extra": "mean: 16.407673640508644 usec\nrounds: 717"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59588.58231987044,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029590061947985236",
            "extra": "mean: 16.781738398004133 usec\nrounds: 16678"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71716.81339225709,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024248282401698034",
            "extra": "mean: 13.943731639754716 usec\nrounds: 25354"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47937.47491552858,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026896505709712227",
            "extra": "mean: 20.860506352537683 usec\nrounds: 35892"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 472392.809303948,
            "unit": "iter/sec",
            "range": "stddev: 5.281407763399476e-7",
            "extra": "mean: 2.116882349402101 usec\nrounds: 33744"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4856.759462318064,
            "unit": "iter/sec",
            "range": "stddev: 0.00000631716935809136",
            "extra": "mean: 205.89860538876962 usec\nrounds: 3340"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98196.14810838248,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035175915606159",
            "extra": "mean: 10.183698844238426 usec\nrounds: 51133"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103119.80992429028,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010589906193153922",
            "extra": "mean: 9.697457750690113 usec\nrounds: 50285"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 210311.91254550792,
            "unit": "iter/sec",
            "range": "stddev: 9.516710625268615e-7",
            "extra": "mean: 4.754842404771613 usec\nrounds: 24087"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1218809.8118026508,
            "unit": "iter/sec",
            "range": "stddev: 7.740416886887237e-7",
            "extra": "mean: 820.4725547138272 nsec\nrounds: 37092"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 292.6330545268344,
            "unit": "iter/sec",
            "range": "stddev: 0.00048015613254013113",
            "extra": "mean: 3.417248955750828 msec\nrounds: 226"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 191.48288980263303,
            "unit": "iter/sec",
            "range": "stddev: 0.0009025117354997915",
            "extra": "mean: 5.222398727273905 msec\nrounds: 176"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 274.20777722744515,
            "unit": "iter/sec",
            "range": "stddev: 0.0005347026296945904",
            "extra": "mean: 3.646869575003109 msec\nrounds: 160"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 241.79555998362173,
            "unit": "iter/sec",
            "range": "stddev: 0.0004129147588931305",
            "extra": "mean: 4.13572523857649 msec\nrounds: 197"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 194.57607960095606,
            "unit": "iter/sec",
            "range": "stddev: 0.0002721616886150043",
            "extra": "mean: 5.139377882681353 msec\nrounds: 179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "e6e79e64ba040cdddc719e50a895e8fe5578b326",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-26T04:42:12Z",
          "url": "https://github.com/stormsia/maily/commit/e6e79e64ba040cdddc719e50a895e8fe5578b326"
        },
        "date": 1795689457570,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 87363.42697354872,
            "unit": "iter/sec",
            "range": "stddev: 0.000001953080840785189",
            "extra": "mean: 11.446437424012373 usec\nrounds: 823"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 84975.4896906943,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011967648106101398",
            "extra": "mean: 11.768099291218446 usec\nrounds: 15238"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 100896.38322332066,
            "unit": "iter/sec",
            "range": "stddev: 0.000001616511540550597",
            "extra": "mean: 9.911158042074051 usec\nrounds: 33219"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 67857.68333710708,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019739167934790904",
            "extra": "mean: 14.73672472772384 usec\nrounds: 42329"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 582773.1819132358,
            "unit": "iter/sec",
            "range": "stddev: 4.7425735618862937e-7",
            "extra": "mean: 1.715933455820693 usec\nrounds: 27215"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5965.636939537159,
            "unit": "iter/sec",
            "range": "stddev: 0.00000465584780994027",
            "extra": "mean: 167.62669437231702 usec\nrounds: 3465"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128378.12635888331,
            "unit": "iter/sec",
            "range": "stddev: 8.200677173640954e-7",
            "extra": "mean: 7.789488975750296 usec\nrounds: 55015"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135362.87747563003,
            "unit": "iter/sec",
            "range": "stddev: 8.594513303071552e-7",
            "extra": "mean: 7.387549811653748 usec\nrounds: 38495"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 272845.57129103475,
            "unit": "iter/sec",
            "range": "stddev: 6.567829818004748e-7",
            "extra": "mean: 3.6650768977786905 usec\nrounds: 24318"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1688665.1743618068,
            "unit": "iter/sec",
            "range": "stddev: 3.0754532013387127e-7",
            "extra": "mean: 592.1837053209364 nsec\nrounds: 34588"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 459.43482679917105,
            "unit": "iter/sec",
            "range": "stddev: 0.00034631428903800183",
            "extra": "mean: 2.1765872799998287 msec\nrounds: 275"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 295.51209475594226,
            "unit": "iter/sec",
            "range": "stddev: 0.00037135166351988494",
            "extra": "mean: 3.383956250000125 msec\nrounds: 256"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 403.64627208255115,
            "unit": "iter/sec",
            "range": "stddev: 0.0004354718054854749",
            "extra": "mean: 2.4774166619715157 msec\nrounds: 213"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 336.77491676965997,
            "unit": "iter/sec",
            "range": "stddev: 0.0003371138193676741",
            "extra": "mean: 2.9693422823528106 msec\nrounds: 255"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 262.08231770758306,
            "unit": "iter/sec",
            "range": "stddev: 0.00009217317798693509",
            "extra": "mean: 3.815595072368616 msec\nrounds: 152"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "13b9fa6ca26c74753600878b9b3d4f6b3b64f134",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-27T06:28:11Z",
          "url": "https://github.com/stormsia/maily/commit/13b9fa6ca26c74753600878b9b3d4f6b3b64f134"
        },
        "date": 1795776002527,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 85643.25951998177,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028193077162973457",
            "extra": "mean: 11.676342138363918 usec\nrounds: 795"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 86908.42153598773,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012592424153205505",
            "extra": "mean: 11.50636477255443 usec\nrounds: 18883"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 98773.19247701214,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020845459641465075",
            "extra": "mean: 10.124204502479088 usec\nrounds: 33848"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 66790.02005119232,
            "unit": "iter/sec",
            "range": "stddev: 0.000001994735884665953",
            "extra": "mean: 14.97229674783049 usec\nrounds: 31087"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 585479.546463046,
            "unit": "iter/sec",
            "range": "stddev: 5.497838622882539e-7",
            "extra": "mean: 1.7080015963685207 usec\nrounds: 31321"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6107.285315613638,
            "unit": "iter/sec",
            "range": "stddev: 0.000004707842214792456",
            "extra": "mean: 163.73887059827393 usec\nrounds: 3493"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 129615.94791674126,
            "unit": "iter/sec",
            "range": "stddev: 7.989938728181365e-7",
            "extra": "mean: 7.715100001755567 usec\nrounds: 56799"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135584.52049928324,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010290029476984147",
            "extra": "mean: 7.375473220081097 usec\nrounds: 55228"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 274513.2607641713,
            "unit": "iter/sec",
            "range": "stddev: 5.648484378010464e-7",
            "extra": "mean: 3.6428112697225195 usec\nrounds: 26620"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1673810.2365880061,
            "unit": "iter/sec",
            "range": "stddev: 3.107680607246956e-7",
            "extra": "mean: 597.4392903931924 nsec\nrounds: 34385"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 432.54411530668267,
            "unit": "iter/sec",
            "range": "stddev: 0.0004842412606858449",
            "extra": "mean: 2.3119029125872617 msec\nrounds: 286"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 281.17770702519994,
            "unit": "iter/sec",
            "range": "stddev: 0.0008190973508492252",
            "extra": "mean: 3.5564697165354477 msec\nrounds: 254"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 422.24318470165343,
            "unit": "iter/sec",
            "range": "stddev: 0.00031886568531138136",
            "extra": "mean: 2.368303471153893 msec\nrounds: 208"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 354.7682261365631,
            "unit": "iter/sec",
            "range": "stddev: 0.000393801433640713",
            "extra": "mean: 2.8187417201648266 msec\nrounds: 243"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 259.81816734000245,
            "unit": "iter/sec",
            "range": "stddev: 0.00013183800843325096",
            "extra": "mean: 3.848845560870203 msec\nrounds: 230"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c6119b94f5eddce1e3b8a3c77647d3dc09f2d7dc",
          "message": "ci(actions): bump anchore/sbom-action from 0.24.3 to 0.24.4 in the github-actions group (#50)\n\nBumps the github-actions group with 1 update:\n[anchore/sbom-action](https://github.com/anchore/sbom-action).\n\nUpdates `anchore/sbom-action` from 0.24.3 to 0.24.4\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a\nhref=\"https://github.com/anchore/sbom-action/releases\">anchore/sbom-action's\nreleases</a>.</em></p>\n<blockquote>\n<h2>v0.24.4</h2>\n<h3>Additional Changes</h3>\n<ul>\n<li>update Syft to v1.57.2 [PR <a\nhref=\"https://redirect.github.com/anchore/sbom-action/pull/751\">#751</a>\n<a\nhref=\"https://github.com/anchore-oss-update-bot\"><code>@​anchore-oss-update-bot</code></a>]</li>\n</ul>\n<h3>Dependencies</h3>\n<p>41 dependency changes (26 updated, 8 added, 7 removed). 12\nvulnerabilities remediated.</p>\n<p>• Updated (26 packages)\n• <code>@​actions/artifact</code> 6.2.1 → 6.3.1\n• <code>@​actions/github</code> 9.0.0 → 9.1.1\n• <code>@​actions/http-client</code> 4.0.0 → 4.0.1\n• <code>@​nodable/entities</code> 3.0.0 → 3.1.0\n• <code>@​octokit/core</code> 7.0.6 → 7.0.8\n• <code>@​octokit/endpoint</code> 11.0.2 → 11.0.5\n• <code>@​octokit/graphql</code> 9.0.3 → 9.0.5\n• <code>@​octokit/openapi-types</code> 27.0.0 → 29.0.1\n• <code>@​octokit/plugin-retry</code> 8.1.0 → 8.1.1\n• <code>@​octokit/request</code> 10.0.7 → 10.0.16\n• <code>@​octokit/request-error</code> 7.1.0 → 7.1.2\n• <code>@​octokit/types</code> 16.0.0 → 18.0.0\n• ansi-regex 6.2.2 → 6.6.0\n• b4a 1.8.0 → 1.9.0\n• bare-events 2.8.2 → 2.9.2\n• brace-expansion 2.1.4 → 2.1.8 (:large_green_circle: remediated\nGHSA-6j4f-fj2g-mc7p, GHSA-q2hr-2g5m-vwhr, GHSA-qhr7-859c-m2p7)\n• fast-xml-builder 1.3.1 → 1.3.2\n• fast-xml-parser 5.11.0 → 5.12.1 (:large_green_circle: remediated\nGHSA-474x-hrwr-fgx4)\n• is-unsafe 2.0.2 → 2.0.3\n• lru-cache 10.2.2 → 10.4.3\n• readable-stream 4.7.0 → 4.8.0\n• streamx 2.23.0 → 2.28.1\n• strip-ansi 7.1.2 → 7.2.0\n• strnum 2.4.2 → 2.5.1\n• tar-stream 3.1.7 → 3.2.2\n• undici 6.28.0 → 6.29.1 (:large_green_circle: remediated\nGHSA-2m5v-pch6-74hx, GHSA-3wwx-pv8p-q78v, GHSA-4qv8-2p9j-2685,\nGHSA-9fm3-97px-rjf6, GHSA-qrxm-fqhp-jwvm, GHSA-r53p-7pc4-xj5r,\nGHSA-rfgv-xxqx-mfg5, GHSA-xjj6-f33q-929c)\n• Added (8 packages)\n• bare-buffer 3.7.2\n• bare-fs 4.8.4\n• bare-path 3.1.3\n• bare-stream 2.13.4\n• bare-url 2.5.7\n• content-type 3.1.1\n• json-with-bigint 3.5.12\n• teex 1.0.1\n• Removed (7 packages)\n• <code>@​bufbuild/protobuf</code> 2.11.0\n• <code>@​bufbuild/protoplugin</code> 2.11.0\n• <code>@​protobuf-ts/plugin</code> 2.11.1\n• <code>@​protobuf-ts/protoc</code> 2.11.1</p>\n<!-- raw HTML omitted -->\n</blockquote>\n<p>... (truncated)</p>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a\nhref=\"https://github.com/anchore/sbom-action/commit/dfcb83b97731532d72be422cbc51ee64adb6fd56\"><code>dfcb83b</code></a>\nchore(deps-dev): bump prettier from 3.8.5 to 3.10.1 (<a\nhref=\"https://redirect.github.com/anchore/sbom-action/issues/786\">#786</a>)</li>\n<li><a\nhref=\"https://github.com/anchore/sbom-action/commit/0b0130846e7e914292afe741e7a57044d9d3ec91\"><code>0b01308</code></a>\nchore(deps): update Syft to latest release (<a\nhref=\"https://redirect.github.com/anchore/sbom-action/issues/751\">#751</a>)</li>\n<li><a\nhref=\"https://github.com/anchore/sbom-action/commit/9932cccf7d1905e9debf4c07b7cd8871e1711709\"><code>9932ccc</code></a>\nchore(deps-dev): bump typescript-eslint from 8.72.1 to 8.72.2 (<a\nhref=\"https://redirect.github.com/anchore/sbom-action/issues/787\">#787</a>)</li>\n<li><a\nhref=\"https://github.com/anchore/sbom-action/commit/73fc65f9f613b4bb1305b6957eddd1217aa991ff\"><code>73fc65f</code></a>\nchore(deps): bump zizmorcore/zizmor-action from 0.8.0 to 0.8.1 (<a\nhref=\"https://redirect.github.com/anchore/sbom-action/issues/785\">#785</a>)</li>\n<li><a\nhref=\"https://github.com/anchore/sbom-action/commit/fc0a57ec1384109c4213df12887d140ef1206b20\"><code>fc0a57e</code></a>\nchore(deps): bump github.com/anchore/go-make in /.make (<a\nhref=\"https://redirect.github.com/anchore/sbom-action/issues/782\">#782</a>)</li>\n<li><a\nhref=\"https://github.com/anchore/sbom-action/commit/fe4947172972f9fdd76dab04b2dde7e7e6262f1d\"><code>fe49471</code></a>\nchore(deps): bump anchore/go-make/.github/actions/setup (<a\nhref=\"https://redirect.github.com/anchore/sbom-action/issues/783\">#783</a>)</li>\n<li><a\nhref=\"https://github.com/anchore/sbom-action/commit/8554c4f7628c49383d6e67d7818d9e3e4d5ef51c\"><code>8554c4f</code></a>\nchore(deps-dev): bump typescript-eslint from 8.72.0 to 8.72.1 (<a\nhref=\"https://redirect.github.com/anchore/sbom-action/issues/779\">#779</a>)</li>\n<li><a\nhref=\"https://github.com/anchore/sbom-action/commit/0be0a1bf70eafd135292ddaa60f5b4f63657f730\"><code>0be0a1b</code></a>\nchore(deps-dev): bump eslint from 10.13.0 to 10.14.0 (<a\nhref=\"https://redirect.github.com/anchore/sbom-action/issues/780\">#780</a>)</li>\n<li><a\nhref=\"https://github.com/anchore/sbom-action/commit/a73747d0a3c3fd4bcdaa9ec259acd4861a449ef7\"><code>a73747d</code></a>\nchore(deps-dev): bump <code>@​types/node</code> from 26.6.5 to 26.6.6\n(<a\nhref=\"https://redirect.github.com/anchore/sbom-action/issues/781\">#781</a>)</li>\n<li><a\nhref=\"https://github.com/anchore/sbom-action/commit/2ed2d2006fea5d582c257dbad4532b1e4cbc8b83\"><code>2ed2d20</code></a>\nchore(deps): bump anchore/go-make/.github/actions/setup (<a\nhref=\"https://redirect.github.com/anchore/sbom-action/issues/776\">#776</a>)</li>\n<li>Additional commits viewable in <a\nhref=\"https://github.com/anchore/sbom-action/compare/v0.24.3...v0.24.4\">compare\nview</a></li>\n</ul>\n</details>\n<br />\n\n\n[![Dependabot compatibility\nscore](https://dependabot-badges.githubapp.com/badges/compatibility_score?dependency-name=anchore/sbom-action&package-manager=github_actions&previous-version=0.24.3&new-version=0.24.4)](https://docs.github.com/en/github/managing-security-vulnerabilities/about-dependabot-security-updates#about-compatibility-scores)\n\nDependabot will resolve any conflicts with this PR as long as you don't\nalter it yourself. You can also trigger a rebase manually by commenting\n`@dependabot rebase`.\n\n[//]: # (dependabot-automerge-start)\n[//]: # (dependabot-automerge-end)\n\n---\n\n<details>\n<summary>Dependabot commands and options</summary>\n<br />\n\nYou can trigger Dependabot actions by commenting on this PR:\n- `@dependabot rebase` will rebase this PR\n- `@dependabot recreate` will recreate this PR, overwriting any edits\nthat have been made to it\n- `@dependabot show <dependency name> ignore conditions` will show all\nof the ignore conditions of the specified dependency\n- `@dependabot ignore <dependency name> major version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's major version (unless you unignore this specific\ndependency's major version or upgrade to it yourself)\n- `@dependabot ignore <dependency name> minor version` will close this\ngroup update PR and stop Dependabot creating any more for the specific\ndependency's minor version (unless you unignore this specific\ndependency's minor version or upgrade to it yourself)\n- `@dependabot ignore <dependency name>` will close this group update PR\nand stop Dependabot creating any more for the specific dependency\n(unless you unignore this specific dependency or upgrade to it yourself)\n- `@dependabot unignore <dependency name>` will remove all of the ignore\nconditions of the specified dependency\n- `@dependabot unignore <dependency name> <ignore condition>` will\nremove the ignore condition of the specified dependency and ignore\nconditions\n\n\n</details>\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-28T09:28:25Z",
          "url": "https://github.com/stormsia/maily/commit/c6119b94f5eddce1e3b8a3c77647d3dc09f2d7dc"
        },
        "date": 1795859896521,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89057.43109939611,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015412821156034856",
            "extra": "mean: 11.228709245878763 usec\nrounds: 822"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 84742.45316049163,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021150379771238024",
            "extra": "mean: 11.800460839930194 usec\nrounds: 20263"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 96894.10583935562,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018591479314414645",
            "extra": "mean: 10.320545211056878 usec\nrounds: 33598"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 66084.50216006841,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022677874396440042",
            "extra": "mean: 15.132140930377629 usec\nrounds: 35663"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 566703.6370528041,
            "unit": "iter/sec",
            "range": "stddev: 3.59640478154543e-7",
            "extra": "mean: 1.7645907571735284 usec\nrounds: 31419"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6121.318473871698,
            "unit": "iter/sec",
            "range": "stddev: 0.000004113966470442351",
            "extra": "mean: 163.3634982836477 usec\nrounds: 3787"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 127721.36690905085,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012072149253530826",
            "extra": "mean: 7.829543514924096 usec\nrounds: 58164"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 131525.30535611024,
            "unit": "iter/sec",
            "range": "stddev: 9.264895997015496e-7",
            "extra": "mean: 7.603099626284527 usec\nrounds: 55658"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 273019.1763823289,
            "unit": "iter/sec",
            "range": "stddev: 6.076047908933055e-7",
            "extra": "mean: 3.6627463801283544 usec\nrounds: 26106"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1633780.4173679263,
            "unit": "iter/sec",
            "range": "stddev: 6.705513225530357e-7",
            "extra": "mean: 612.0773571340956 nsec\nrounds: 35446"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 445.1598356842406,
            "unit": "iter/sec",
            "range": "stddev: 0.0003714139066426143",
            "extra": "mean: 2.246384152026952 msec\nrounds: 296"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 295.66570999385067,
            "unit": "iter/sec",
            "range": "stddev: 0.0003130593626166568",
            "extra": "mean: 3.382198091286265 msec\nrounds: 241"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 414.88554862611886,
            "unit": "iter/sec",
            "range": "stddev: 0.00035799052708997386",
            "extra": "mean: 2.4103032831860984 msec\nrounds: 226"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 352.19160312178883,
            "unit": "iter/sec",
            "range": "stddev: 0.00044237607121044354",
            "extra": "mean: 2.8393635485233224 msec\nrounds: 237"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 260.76147548085186,
            "unit": "iter/sec",
            "range": "stddev: 0.00011025611807175646",
            "extra": "mean: 3.8349223103450014 msec\nrounds: 232"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "b77c7066f1212897978bdf6aaad204a466d3881f",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-29T05:21:01Z",
          "url": "https://github.com/stormsia/maily/commit/b77c7066f1212897978bdf6aaad204a466d3881f"
        },
        "date": 1795946419842,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 125532.90678181424,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013071502419237582",
            "extra": "mean: 7.966038751401466 usec\nrounds: 929"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 123473.80264999256,
            "unit": "iter/sec",
            "range": "stddev: 7.385763817553137e-7",
            "extra": "mean: 8.09888396192567 usec\nrounds: 26250"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 142008.59688154215,
            "unit": "iter/sec",
            "range": "stddev: 0.000001079207995570255",
            "extra": "mean: 7.041827198913596 usec\nrounds: 36950"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 91980.01163083088,
            "unit": "iter/sec",
            "range": "stddev: 0.000003857798587744176",
            "extra": "mean: 10.871927305397392 usec\nrounds: 59578"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 837357.7306200258,
            "unit": "iter/sec",
            "range": "stddev: 2.8223724625137225e-7",
            "extra": "mean: 1.1942327196997928 usec\nrounds: 31669"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8559.955050621553,
            "unit": "iter/sec",
            "range": "stddev: 0.000006608493350386846",
            "extra": "mean: 116.8230433555125 usec\nrounds: 4959"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 146361.60071756915,
            "unit": "iter/sec",
            "range": "stddev: 6.112120520203301e-7",
            "extra": "mean: 6.832393162532286 usec\nrounds: 62567"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 185125.01671851636,
            "unit": "iter/sec",
            "range": "stddev: 7.670744301596053e-7",
            "extra": "mean: 5.401755082731502 usec\nrounds: 62368"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 372943.75024010096,
            "unit": "iter/sec",
            "range": "stddev: 0.000002982201498266151",
            "extra": "mean: 2.6813695077507016 usec\nrounds: 26105"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2158131.49676606,
            "unit": "iter/sec",
            "range": "stddev: 2.8620760197236873e-7",
            "extra": "mean: 463.3637947912306 nsec\nrounds: 32128"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 627.5470484961609,
            "unit": "iter/sec",
            "range": "stddev: 0.00020107879131882258",
            "extra": "mean: 1.5935060206184968 msec\nrounds: 388"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 410.6911784685309,
            "unit": "iter/sec",
            "range": "stddev: 0.00034337433656855853",
            "extra": "mean: 2.434919599999698 msec\nrounds: 315"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 556.2534423503533,
            "unit": "iter/sec",
            "range": "stddev: 0.00019855819027950062",
            "extra": "mean: 1.7977416836733122 msec\nrounds: 294"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 444.31667102342345,
            "unit": "iter/sec",
            "range": "stddev: 0.0006689359181001089",
            "extra": "mean: 2.2506470389612776 msec\nrounds: 308"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 346.9101444957656,
            "unit": "iter/sec",
            "range": "stddev: 0.00012140222909114665",
            "extra": "mean: 2.882590826086972 msec\nrounds: 276"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "43621fa6933556a4b6aab74ace86f89710a9f319",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-11-30T03:56:10Z",
          "url": "https://github.com/stormsia/maily/commit/43621fa6933556a4b6aab74ace86f89710a9f319"
        },
        "date": 1796037501571,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89785.98893858126,
            "unit": "iter/sec",
            "range": "stddev: 0.000001916286339460362",
            "extra": "mean: 11.137595206352932 usec\nrounds: 751"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85779.87680596225,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010727803965276771",
            "extra": "mean: 11.657745816796202 usec\nrounds: 20678"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 100655.25757272485,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016146891469149398",
            "extra": "mean: 9.934900810099125 usec\nrounds: 32836"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 68396.85780006957,
            "unit": "iter/sec",
            "range": "stddev: 0.000001976779289757602",
            "extra": "mean: 14.620554688683121 usec\nrounds: 39862"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 584951.3019977894,
            "unit": "iter/sec",
            "range": "stddev: 3.407021982270879e-7",
            "extra": "mean: 1.709544019450322 usec\nrounds: 31293"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6017.767672403592,
            "unit": "iter/sec",
            "range": "stddev: 0.000005827300734787909",
            "extra": "mean: 166.1745774244196 usec\nrounds: 3836"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128342.37327160235,
            "unit": "iter/sec",
            "range": "stddev: 0.000001659006951247454",
            "extra": "mean: 7.791658939357208 usec\nrounds: 25796"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135611.35243535833,
            "unit": "iter/sec",
            "range": "stddev: 0.000001081847624580454",
            "extra": "mean: 7.374013915808919 usec\nrounds: 55692"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 274696.57454625744,
            "unit": "iter/sec",
            "range": "stddev: 6.094964325013945e-7",
            "extra": "mean: 3.640380305621923 usec\nrounds: 25916"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1711380.2555354787,
            "unit": "iter/sec",
            "range": "stddev: 2.8818665843396895e-7",
            "extra": "mean: 584.3236748615562 nsec\nrounds: 35996"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 456.6904605358825,
            "unit": "iter/sec",
            "range": "stddev: 0.0003367279979873874",
            "extra": "mean: 2.1896669328862175 msec\nrounds: 298"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 295.45995580326627,
            "unit": "iter/sec",
            "range": "stddev: 0.0003353227980204699",
            "extra": "mean: 3.384553406844262 msec\nrounds: 263"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 367.7451088267978,
            "unit": "iter/sec",
            "range": "stddev: 0.0007590170265918364",
            "extra": "mean: 2.719274780269027 msec\nrounds: 223"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 335.67432509933934,
            "unit": "iter/sec",
            "range": "stddev: 0.0004475940941575616",
            "extra": "mean: 2.9790780087337936 msec\nrounds: 229"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 259.23586545720553,
            "unit": "iter/sec",
            "range": "stddev: 0.00008958397257370942",
            "extra": "mean: 3.857490931034307 msec\nrounds: 232"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "c9235c26cb5fbdafa76fb1f13651f7e8fdc619c1",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-01T05:28:03Z",
          "url": "https://github.com/stormsia/maily/commit/c9235c26cb5fbdafa76fb1f13651f7e8fdc619c1"
        },
        "date": 1796151263372,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 83821.52094969795,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031199430738553053",
            "extra": "mean: 11.930110414008224 usec\nrounds: 797"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 84759.9551066509,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012152871077718348",
            "extra": "mean: 11.798024181840706 usec\nrounds: 17906"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 99100.9406374448,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016150357938210592",
            "extra": "mean: 10.090721577088189 usec\nrounds: 30486"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 67196.05568366304,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020086660268414338",
            "extra": "mean: 14.881825872454055 usec\nrounds: 33039"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 571396.3627014145,
            "unit": "iter/sec",
            "range": "stddev: 3.966301181262764e-7",
            "extra": "mean: 1.7500986447870586 usec\nrounds: 32024"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5947.50839869667,
            "unit": "iter/sec",
            "range": "stddev: 0.000004719849855669285",
            "extra": "mean: 168.13763562219413 usec\nrounds: 3801"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 127775.65072742816,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011338446750251846",
            "extra": "mean: 7.826217235498229 usec\nrounds: 56929"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 132003.89505851376,
            "unit": "iter/sec",
            "range": "stddev: 8.217038261943433e-7",
            "extra": "mean: 7.575534036754953 usec\nrounds: 52032"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 275005.5438763129,
            "unit": "iter/sec",
            "range": "stddev: 5.346274290017716e-7",
            "extra": "mean: 3.6362903303860743 usec\nrounds: 24913"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1677413.6953041512,
            "unit": "iter/sec",
            "range": "stddev: 3.152331193046291e-7",
            "extra": "mean: 596.1558575558657 nsec\nrounds: 32966"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 437.29301311047203,
            "unit": "iter/sec",
            "range": "stddev: 0.000501194991582819",
            "extra": "mean: 2.286796198473386 msec\nrounds: 262"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 293.7914450756773,
            "unit": "iter/sec",
            "range": "stddev: 0.00024705130582018594",
            "extra": "mean: 3.403775081818368 msec\nrounds: 220"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 380.8475420170643,
            "unit": "iter/sec",
            "range": "stddev: 0.0004723607732488046",
            "extra": "mean: 2.6257226046510596 msec\nrounds: 215"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 334.6422627051531,
            "unit": "iter/sec",
            "range": "stddev: 0.0004329255131500014",
            "extra": "mean: 2.9882657137095707 msec\nrounds: 248"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 257.85782939735395,
            "unit": "iter/sec",
            "range": "stddev: 0.0002026964744423474",
            "extra": "mean: 3.878106018099684 msec\nrounds: 221"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "6d8d753c2fb5afef7ba265c30cefd54d3bf233ec",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-02T23:49:12Z",
          "url": "https://github.com/stormsia/maily/commit/6d8d753c2fb5afef7ba265c30cefd54d3bf233ec"
        },
        "date": 1796256375814,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 90081.03448132225,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013797256066775781",
            "extra": "mean: 11.101115853718841 usec\nrounds: 820"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 86553.35541826201,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011961979217991407",
            "extra": "mean: 11.55356710514089 usec\nrounds: 20982"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 100169.72155415869,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015972627235745038",
            "extra": "mean: 9.983056601183929 usec\nrounds: 29010"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 66898.33485439612,
            "unit": "iter/sec",
            "range": "stddev: 0.00000195011359224487",
            "extra": "mean: 14.948055167239884 usec\nrounds: 38628"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 564666.5546930775,
            "unit": "iter/sec",
            "range": "stddev: 3.476573909309659e-7",
            "extra": "mean: 1.7709566675921626 usec\nrounds: 25039"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5915.739088933875,
            "unit": "iter/sec",
            "range": "stddev: 0.000006778543890886271",
            "extra": "mean: 169.04058562532353 usec\nrounds: 3854"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 127198.86412745618,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013230892534429802",
            "extra": "mean: 7.861705423705491 usec\nrounds: 55534"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 134339.6756755531,
            "unit": "iter/sec",
            "range": "stddev: 0.000001197311785890916",
            "extra": "mean: 7.443817286079532 usec\nrounds: 54298"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 273221.7752121237,
            "unit": "iter/sec",
            "range": "stddev: 7.145614820422541e-7",
            "extra": "mean: 3.6600303882207808 usec\nrounds: 26326"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1686170.0621535673,
            "unit": "iter/sec",
            "range": "stddev: 3.273894976122263e-7",
            "extra": "mean: 593.0599898819253 nsec\nrounds: 33689"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 459.6072471583075,
            "unit": "iter/sec",
            "range": "stddev: 0.0003561933457777478",
            "extra": "mean: 2.1757707394364894 msec\nrounds: 284"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 310.7759664259482,
            "unit": "iter/sec",
            "range": "stddev: 0.0003042771231556015",
            "extra": "mean: 3.2177520401606743 msec\nrounds: 249"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 436.5042951500487,
            "unit": "iter/sec",
            "range": "stddev: 0.0002616248233329037",
            "extra": "mean: 2.290928201877714 msec\nrounds: 213"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 363.5935861279293,
            "unit": "iter/sec",
            "range": "stddev: 0.00018793989156990593",
            "extra": "mean: 2.7503235429685304 msec\nrounds: 256"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 260.91586976511684,
            "unit": "iter/sec",
            "range": "stddev: 0.00019525997763092048",
            "extra": "mean: 3.832653034482823 msec\nrounds: 232"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "aa6464163dfccf3e1f942d98cd4d0efba72abbcc",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-03T23:30:05Z",
          "url": "https://github.com/stormsia/maily/commit/aa6464163dfccf3e1f942d98cd4d0efba72abbcc"
        },
        "date": 1796353082768,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 79973.05120275915,
            "unit": "iter/sec",
            "range": "stddev: 0.00000267213646060664",
            "extra": "mean: 12.50421216847981 usec\nrounds: 641"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 74583.83925973965,
            "unit": "iter/sec",
            "range": "stddev: 0.000009299950435347304",
            "extra": "mean: 13.407730279444062 usec\nrounds: 15783"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 83287.81701674392,
            "unit": "iter/sec",
            "range": "stddev: 0.000002136786571420609",
            "extra": "mean: 12.006557931503513 usec\nrounds: 25487"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 55754.901512158925,
            "unit": "iter/sec",
            "range": "stddev: 0.000002526886077173872",
            "extra": "mean: 17.93564283818028 usec\nrounds: 33923"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 554477.2230629523,
            "unit": "iter/sec",
            "range": "stddev: 4.538501698191894e-7",
            "extra": "mean: 1.8035005919196532 usec\nrounds: 31255"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5536.2216114670855,
            "unit": "iter/sec",
            "range": "stddev: 0.000005721987335574497",
            "extra": "mean: 180.6286074113645 usec\nrounds: 3724"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 89590.75778740877,
            "unit": "iter/sec",
            "range": "stddev: 9.81044718546358e-7",
            "extra": "mean: 11.16186562873946 usec\nrounds: 48366"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 113650.24842955431,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011309629810126374",
            "extra": "mean: 8.798924892978533 usec\nrounds: 43671"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 251736.72022058698,
            "unit": "iter/sec",
            "range": "stddev: 8.026908757230973e-7",
            "extra": "mean: 3.97240418133572 usec\nrounds: 23581"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1518361.6250382122,
            "unit": "iter/sec",
            "range": "stddev: 4.0099360251750456e-7",
            "extra": "mean: 658.6046324602239 nsec\nrounds: 31085"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 282.41817307361663,
            "unit": "iter/sec",
            "range": "stddev: 0.0006348544252101895",
            "extra": "mean: 3.5408486256985117 msec\nrounds: 179"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 197.97537260324688,
            "unit": "iter/sec",
            "range": "stddev: 0.0010614240263464218",
            "extra": "mean: 5.051133314465597 msec\nrounds: 159"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 283.959146506146,
            "unit": "iter/sec",
            "range": "stddev: 0.0004829800035333287",
            "extra": "mean: 3.521633348684389 msec\nrounds: 152"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 245.87905625132154,
            "unit": "iter/sec",
            "range": "stddev: 0.0005391082602702945",
            "extra": "mean: 4.067040175141494 msec\nrounds: 177"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 204.16284374498744,
            "unit": "iter/sec",
            "range": "stddev: 0.00036536193864006165",
            "extra": "mean: 4.898050897297769 msec\nrounds: 185"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "4907405315daaf75b0679952d54310b2b3f7e51e",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-05T03:19:14Z",
          "url": "https://github.com/stormsia/maily/commit/4907405315daaf75b0679952d54310b2b3f7e51e"
        },
        "date": 1796466238729,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 105816.76326873277,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027142943498041957",
            "extra": "mean: 9.450298507622984 usec\nrounds: 737"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 107175.76868960755,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014961417057274926",
            "extra": "mean: 9.330467252314344 usec\nrounds: 21971"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 120803.86892310494,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015516324800875817",
            "extra": "mean: 8.277880575468393 usec\nrounds: 29056"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 80534.62100791864,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017939136160044558",
            "extra": "mean: 12.417020003132242 usec\nrounds: 31895"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 789405.1158998029,
            "unit": "iter/sec",
            "range": "stddev: 3.4396173815350203e-7",
            "extra": "mean: 1.266776690267773 usec\nrounds: 25440"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7747.765856646507,
            "unit": "iter/sec",
            "range": "stddev: 0.000004639556206945921",
            "extra": "mean: 129.069465766333 usec\nrounds: 4221"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 111729.10824956957,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023825932786926682",
            "extra": "mean: 8.950219111802967 usec\nrounds: 55191"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 141677.0072071036,
            "unit": "iter/sec",
            "range": "stddev: 0.000002318204806963238",
            "extra": "mean: 7.058308329016288 usec\nrounds: 44339"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 331853.83894995984,
            "unit": "iter/sec",
            "range": "stddev: 6.641533052931857e-7",
            "extra": "mean: 3.0133748133339804 usec\nrounds: 21424"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2092104.3570259449,
            "unit": "iter/sec",
            "range": "stddev: 0.000001038408644642038",
            "extra": "mean: 477.98762840949365 nsec\nrounds: 28614"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 368.9667695747205,
            "unit": "iter/sec",
            "range": "stddev: 0.0005359118308162882",
            "extra": "mean: 2.710271174698531 msec\nrounds: 166"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 246.9033491555448,
            "unit": "iter/sec",
            "range": "stddev: 0.00023838810356986988",
            "extra": "mean: 4.050167822430053 msec\nrounds: 214"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 341.85461016386193,
            "unit": "iter/sec",
            "range": "stddev: 0.0003458601582695344",
            "extra": "mean: 2.9252201674877747 msec\nrounds: 203"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 286.03369842099085,
            "unit": "iter/sec",
            "range": "stddev: 0.0004899291314426073",
            "extra": "mean: 3.496091563757559 msec\nrounds: 149"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 262.36936157219156,
            "unit": "iter/sec",
            "range": "stddev: 0.00019032058832932464",
            "extra": "mean: 3.8114206400004806 msec\nrounds: 225"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "38fd9042c9d80d053eacb518f07dd7b075b3e833",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-06T02:57:21Z",
          "url": "https://github.com/stormsia/maily/commit/38fd9042c9d80d053eacb518f07dd7b075b3e833"
        },
        "date": 1796551459104,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62370.48839622062,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031184309754994605",
            "extra": "mean: 16.033223816483623 usec\nrounds: 697"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 61571.20928620878,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029436907355724103",
            "extra": "mean: 16.241357147162418 usec\nrounds: 16517"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74298.97917996853,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022036579750010227",
            "extra": "mean: 13.45913511917545 usec\nrounds: 25385"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49397.853955013554,
            "unit": "iter/sec",
            "range": "stddev: 0.000002813390722341634",
            "extra": "mean: 20.243794414848395 usec\nrounds: 30581"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 468406.82352614426,
            "unit": "iter/sec",
            "range": "stddev: 5.76384007121447e-7",
            "extra": "mean: 2.13489631186849 usec\nrounds: 16675"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4810.04351819287,
            "unit": "iter/sec",
            "range": "stddev: 0.000009583527282580977",
            "extra": "mean: 207.8983269522891 usec\nrounds: 3291"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96775.61395232264,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011451009870396688",
            "extra": "mean: 10.333181667983618 usec\nrounds: 48429"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102841.32644345092,
            "unit": "iter/sec",
            "range": "stddev: 0.000005485586868067004",
            "extra": "mean: 9.723717444950179 usec\nrounds: 45807"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 212030.2488434399,
            "unit": "iter/sec",
            "range": "stddev: 9.598492352521692e-7",
            "extra": "mean: 4.716308194018041 usec\nrounds: 24530"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1255655.074192814,
            "unit": "iter/sec",
            "range": "stddev: 4.5352438392190295e-7",
            "extra": "mean: 796.3970524650972 nsec\nrounds: 39219"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 286.16016852512166,
            "unit": "iter/sec",
            "range": "stddev: 0.00044425496350268046",
            "extra": "mean: 3.4945464463277016 msec\nrounds: 177"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 192.5306521680961,
            "unit": "iter/sec",
            "range": "stddev: 0.0006259498096544813",
            "extra": "mean: 5.193978147058436 msec\nrounds: 170"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 275.4908152815733,
            "unit": "iter/sec",
            "range": "stddev: 0.0004672263191282063",
            "extra": "mean: 3.6298850797545508 msec\nrounds: 163"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 235.5761641463858,
            "unit": "iter/sec",
            "range": "stddev: 0.0006578749340279089",
            "extra": "mean: 4.2449116345175115 msec\nrounds: 197"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 193.93671948352136,
            "unit": "iter/sec",
            "range": "stddev: 0.0002359720654958432",
            "extra": "mean: 5.156321106509019 msec\nrounds: 169"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad414a84decee6c1d7e306d65e578c4813c27725",
          "message": "Merge pull request #51 from stormsia/dependabot/npm_and_yarn/site/site-dependencies-48148c4663\n\ndeps(site): bump the site-dependencies group in /site with 5 updates",
          "timestamp": "2026-12-07T03:37:09+03:00",
          "tree_id": "8cb3782124dd2ab6a5eca320796c4f7ae1ad543d",
          "url": "https://github.com/stormsia/maily/commit/ad414a84decee6c1d7e306d65e578c4813c27725"
        },
        "date": 1796603869444,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89505.78072131329,
            "unit": "iter/sec",
            "range": "stddev: 0.000001958913864938105",
            "extra": "mean: 11.172462738620391 usec\nrounds: 832"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85639.89665231208,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012660856334257866",
            "extra": "mean: 11.67680063954167 usec\nrounds: 21268"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 98977.52914984875,
            "unit": "iter/sec",
            "range": "stddev: 0.000001637507735385346",
            "extra": "mean: 10.103303331466607 usec\nrounds: 30076"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 65944.24124754398,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020444603666938264",
            "extra": "mean: 15.164326423078588 usec\nrounds: 39988"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 553823.2917687986,
            "unit": "iter/sec",
            "range": "stddev: 4.162776858245105e-7",
            "extra": "mean: 1.8056300897100301 usec\nrounds: 31067"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5877.758074129059,
            "unit": "iter/sec",
            "range": "stddev: 0.00000859279937778614",
            "extra": "mean: 170.1328954659597 usec\nrounds: 3970"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 129489.17217765765,
            "unit": "iter/sec",
            "range": "stddev: 8.038097699352862e-7",
            "extra": "mean: 7.722653432582082 usec\nrounds: 59720"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 136243.1213742789,
            "unit": "iter/sec",
            "range": "stddev: 8.564031655005994e-7",
            "extra": "mean: 7.339820094497543 usec\nrounds: 50710"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 274568.01196327776,
            "unit": "iter/sec",
            "range": "stddev: 5.976478301324906e-7",
            "extra": "mean: 3.642084862142446 usec\nrounds: 24746"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1695805.360413903,
            "unit": "iter/sec",
            "range": "stddev: 3.0473449686461545e-7",
            "extra": "mean: 589.6903166740346 nsec\nrounds: 34348"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 468.35478488244445,
            "unit": "iter/sec",
            "range": "stddev: 0.0002518621920252216",
            "extra": "mean: 2.1351335190287353 msec\nrounds: 289"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 299.6270217672922,
            "unit": "iter/sec",
            "range": "stddev: 0.0003801632111005938",
            "extra": "mean: 3.3374826946571536 msec\nrounds: 262"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 398.7444877823294,
            "unit": "iter/sec",
            "range": "stddev: 0.0003909113618242455",
            "extra": "mean: 2.5078716587698384 msec\nrounds: 211"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 343.83649041554116,
            "unit": "iter/sec",
            "range": "stddev: 0.0004556851024750621",
            "extra": "mean: 2.908359141263503 msec\nrounds: 269"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 261.410464101016,
            "unit": "iter/sec",
            "range": "stddev: 0.0002480986722502229",
            "extra": "mean: 3.8254015708168945 msec\nrounds: 233"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79e342a77437946296ae2d43870e4acef4248adf",
          "message": "Merge pull request #52 from stormsia/dependabot/github_actions/github-actions-f4e18cc8c8\n\nci(actions): bump crate-ci/typos from 1.52.2 to 1.53.0 in the github-actions group",
          "timestamp": "2026-12-07T03:37:43+03:00",
          "tree_id": "c999f12c647856eba2c55ffc6b36940ca10972fe",
          "url": "https://github.com/stormsia/maily/commit/79e342a77437946296ae2d43870e4acef4248adf"
        },
        "date": 1796603909150,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 124199.34058528469,
            "unit": "iter/sec",
            "range": "stddev: 0.000001907486482514185",
            "extra": "mean: 8.05157253885196 usec\nrounds: 772"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 120652.00156390281,
            "unit": "iter/sec",
            "range": "stddev: 9.320442881216131e-7",
            "extra": "mean: 8.288300127953985 usec\nrounds: 14064"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 135290.03530154072,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011504181652938727",
            "extra": "mean: 7.391527378724926 usec\nrounds: 28818"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 91106.17546758622,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014506069412725896",
            "extra": "mean: 10.976204355716591 usec\nrounds: 32463"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 803085.7110314165,
            "unit": "iter/sec",
            "range": "stddev: 3.0723752374502975e-7",
            "extra": "mean: 1.2451971019577512 usec\nrounds: 27260"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8294.766807898244,
            "unit": "iter/sec",
            "range": "stddev: 0.00000690650904448031",
            "extra": "mean: 120.55794010360893 usec\nrounds: 4441"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 145071.65445271166,
            "unit": "iter/sec",
            "range": "stddev: 7.210972166192469e-7",
            "extra": "mean: 6.893145347880245 usec\nrounds: 62058"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 189327.14208614072,
            "unit": "iter/sec",
            "range": "stddev: 7.148582617682355e-7",
            "extra": "mean: 5.281862859077102 usec\nrounds: 56606"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 376866.59970635036,
            "unit": "iter/sec",
            "range": "stddev: 9.487598696363475e-7",
            "extra": "mean: 2.6534588121610865 usec\nrounds: 23757"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2216609.7000136334,
            "unit": "iter/sec",
            "range": "stddev: 2.7643175407539674e-7",
            "extra": "mean: 451.13941348982166 nsec\nrounds: 30076"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 611.1098252622893,
            "unit": "iter/sec",
            "range": "stddev: 0.00024072170506513846",
            "extra": "mean: 1.6363670794702054 msec\nrounds: 302"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 387.051197008737,
            "unit": "iter/sec",
            "range": "stddev: 0.00042956431666818333",
            "extra": "mean: 2.583637533557161 msec\nrounds: 298"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 569.3754955111275,
            "unit": "iter/sec",
            "range": "stddev: 0.00033178709239387966",
            "extra": "mean: 1.7563102168671687 msec\nrounds: 249"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 441.3463668444792,
            "unit": "iter/sec",
            "range": "stddev: 0.00025910266765340087",
            "extra": "mean: 2.265794113475456 msec\nrounds: 282"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 327.85024338307824,
            "unit": "iter/sec",
            "range": "stddev: 0.00017384762255935984",
            "extra": "mean: 3.0501731207548475 msec\nrounds: 265"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "db06d59b44ecb9f4727a5c6766cb94db7da5061e",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-07T10:56:03Z",
          "url": "https://github.com/stormsia/maily/commit/db06d59b44ecb9f4727a5c6766cb94db7da5061e"
        },
        "date": 1796641924859,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 119518.80608348524,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017661273779364646",
            "extra": "mean: 8.366884114467213 usec\nrounds: 768"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 117812.29274426574,
            "unit": "iter/sec",
            "range": "stddev: 7.775375255315525e-7",
            "extra": "mean: 8.48807859270418 usec\nrounds: 14467"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 135413.73174324582,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012902009071742086",
            "extra": "mean: 7.3847754369259375 usec\nrounds: 28669"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 88558.1976702695,
            "unit": "iter/sec",
            "range": "stddev: 0.000001587951277761771",
            "extra": "mean: 11.292009393905236 usec\nrounds: 38642"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 827252.6634311544,
            "unit": "iter/sec",
            "range": "stddev: 2.54239457757754e-7",
            "extra": "mean: 1.2088205263097613 usec\nrounds: 30322"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8304.925375918381,
            "unit": "iter/sec",
            "range": "stddev: 0.000004909613889000783",
            "extra": "mean: 120.41047387369416 usec\nrounds: 4440"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 143504.6947456052,
            "unit": "iter/sec",
            "range": "stddev: 7.097932599171158e-7",
            "extra": "mean: 6.9684131363975785 usec\nrounds: 58494"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 186169.9047842934,
            "unit": "iter/sec",
            "range": "stddev: 7.510897690833356e-7",
            "extra": "mean: 5.371437457405666 usec\nrounds: 48375"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 371337.7521347125,
            "unit": "iter/sec",
            "range": "stddev: 4.84200924976193e-7",
            "extra": "mean: 2.6929661588440488 usec\nrounds: 21660"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2215899.824975058,
            "unit": "iter/sec",
            "range": "stddev: 2.482138955252538e-7",
            "extra": "mean: 451.28393834827625 nsec\nrounds: 29281"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 600.4897917505331,
            "unit": "iter/sec",
            "range": "stddev: 0.0002686348673266475",
            "extra": "mean: 1.6653072437498473 msec\nrounds: 320"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 396.1571774746582,
            "unit": "iter/sec",
            "range": "stddev: 0.00026033467340125417",
            "extra": "mean: 2.5242506178345567 msec\nrounds: 314"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 490.99918136165525,
            "unit": "iter/sec",
            "range": "stddev: 0.0008247085245560149",
            "extra": "mean: 2.036663273504381 msec\nrounds: 234"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 439.7101968767624,
            "unit": "iter/sec",
            "range": "stddev: 0.0010170166051819659",
            "extra": "mean: 2.2742251762705203 msec\nrounds: 295"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 342.7543439167889,
            "unit": "iter/sec",
            "range": "stddev: 0.0001612615851752256",
            "extra": "mean: 2.917541433822854 msec\nrounds: 272"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "62784e5ea1504c6dd88d40007b5d933da42f461d",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-08T11:36:59Z",
          "url": "https://github.com/stormsia/maily/commit/62784e5ea1504c6dd88d40007b5d933da42f461d"
        },
        "date": 1796734664010,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60964.86006978469,
            "unit": "iter/sec",
            "range": "stddev: 0.000002579978043885516",
            "extra": "mean: 16.40289174543055 usec\nrounds: 739"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 60127.508084933215,
            "unit": "iter/sec",
            "range": "stddev: 0.000002755799028755149",
            "extra": "mean: 16.631322864527302 usec\nrounds: 13978"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73405.22001513212,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022622454224354816",
            "extra": "mean: 13.623009369004752 usec\nrounds: 29032"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48901.40970454156,
            "unit": "iter/sec",
            "range": "stddev: 0.000002643018187402878",
            "extra": "mean: 20.44930823143792 usec\nrounds: 34101"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 470811.69835926406,
            "unit": "iter/sec",
            "range": "stddev: 6.269134772621346e-7",
            "extra": "mean: 2.1239914035375693 usec\nrounds: 31408"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4871.441930624987,
            "unit": "iter/sec",
            "range": "stddev: 0.000011855938474957154",
            "extra": "mean: 205.27802942971832 usec\nrounds: 3296"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97985.64884235783,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013005390872325668",
            "extra": "mean: 10.205576141143172 usec\nrounds: 50564"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 103326.87359876647,
            "unit": "iter/sec",
            "range": "stddev: 9.97283361982173e-7",
            "extra": "mean: 9.678024362598523 usec\nrounds: 44125"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 216076.5835361558,
            "unit": "iter/sec",
            "range": "stddev: 8.28162417333326e-7",
            "extra": "mean: 4.627988760441834 usec\nrounds: 24823"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1266092.387238363,
            "unit": "iter/sec",
            "range": "stddev: 3.3282487772649857e-7",
            "extra": "mean: 789.8317769536777 nsec\nrounds: 37480"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 291.08245010463224,
            "unit": "iter/sec",
            "range": "stddev: 0.00045163506644279585",
            "extra": "mean: 3.4354527373276573 msec\nrounds: 217"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 201.55868041361967,
            "unit": "iter/sec",
            "range": "stddev: 0.0006793695827254052",
            "extra": "mean: 4.9613343267970125 msec\nrounds: 153"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 274.65388501598835,
            "unit": "iter/sec",
            "range": "stddev: 0.000563642396877349",
            "extra": "mean: 3.64094613095237 msec\nrounds: 168"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 244.69163817369514,
            "unit": "iter/sec",
            "range": "stddev: 0.000598760104386409",
            "extra": "mean: 4.086776350281928 msec\nrounds: 177"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 197.1779416659992,
            "unit": "iter/sec",
            "range": "stddev: 0.0001404799852216048",
            "extra": "mean: 5.071561207865256 msec\nrounds: 178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "cedb44f93b65ab4d93727cd99d4db88e0a670a6f",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-09T07:38:16Z",
          "url": "https://github.com/stormsia/maily/commit/cedb44f93b65ab4d93727cd99d4db88e0a670a6f"
        },
        "date": 1796826588285,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 102253.87327657915,
            "unit": "iter/sec",
            "range": "stddev: 0.000002133183581474019",
            "extra": "mean: 9.779580645274649 usec\nrounds: 868"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 101860.60953390924,
            "unit": "iter/sec",
            "range": "stddev: 0.000001480669521742973",
            "extra": "mean: 9.817337679165385 usec\nrounds: 20632"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 115440.86594989117,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014692839984969352",
            "extra": "mean: 8.662443682933432 usec\nrounds: 27141"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 76344.79444163835,
            "unit": "iter/sec",
            "range": "stddev: 0.000002061600191053447",
            "extra": "mean: 13.0984700045849 usec\nrounds: 37889"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 752200.5967528727,
            "unit": "iter/sec",
            "range": "stddev: 3.830095279437171e-7",
            "extra": "mean: 1.329432606563777 usec\nrounds: 31368"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7529.52715708996,
            "unit": "iter/sec",
            "range": "stddev: 0.000004512420850077402",
            "extra": "mean: 132.81046460644995 usec\nrounds: 4012"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 120665.15977183131,
            "unit": "iter/sec",
            "range": "stddev: 8.902884907728756e-7",
            "extra": "mean: 8.287396311337295 usec\nrounds: 58449"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 153940.89320140128,
            "unit": "iter/sec",
            "range": "stddev: 8.355277859496456e-7",
            "extra": "mean: 6.495999725632989 usec\nrounds: 54669"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 335074.90873765916,
            "unit": "iter/sec",
            "range": "stddev: 5.888291236120699e-7",
            "extra": "mean: 2.984407289006924 usec\nrounds: 23762"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2061859.3627924726,
            "unit": "iter/sec",
            "range": "stddev: 3.514061092660071e-7",
            "extra": "mean: 484.99913138869624 nsec\nrounds: 29931"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 470.55605760968643,
            "unit": "iter/sec",
            "range": "stddev: 0.000317792883152094",
            "extra": "mean: 2.1251453122923625 msec\nrounds: 301"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 303.3709540458082,
            "unit": "iter/sec",
            "range": "stddev: 0.00035105232084473633",
            "extra": "mean: 3.2962944759998436 msec\nrounds: 250"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 436.7325144367991,
            "unit": "iter/sec",
            "range": "stddev: 0.00025517493429797643",
            "extra": "mean: 2.289731052632018 msec\nrounds: 209"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 364.23410127290447,
            "unit": "iter/sec",
            "range": "stddev: 0.00037009980648993113",
            "extra": "mean: 2.74548702745091 msec\nrounds: 255"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 272.13162046593897,
            "unit": "iter/sec",
            "range": "stddev: 0.00004894357987434793",
            "extra": "mean: 3.6746924090916653 msec\nrounds: 242"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "33f8c6644de8a1b125fbdef711027ef525ac02c2",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-10T12:45:35Z",
          "url": "https://github.com/stormsia/maily/commit/33f8c6644de8a1b125fbdef711027ef525ac02c2"
        },
        "date": 1796920541604,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 67331.2150721573,
            "unit": "iter/sec",
            "range": "stddev: 0.000002789280660083262",
            "extra": "mean: 14.851952380902725 usec\nrounds: 693"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 66257.02483692374,
            "unit": "iter/sec",
            "range": "stddev: 0.000001761777914215589",
            "extra": "mean: 15.092739259893838 usec\nrounds: 15782"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 78875.92267824222,
            "unit": "iter/sec",
            "range": "stddev: 0.000002064370907346306",
            "extra": "mean: 12.678140122421011 usec\nrounds: 26798"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 52299.93061960784,
            "unit": "iter/sec",
            "range": "stddev: 0.000002770193790676122",
            "extra": "mean: 19.12048425595977 usec\nrounds: 36363"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 439139.8089758816,
            "unit": "iter/sec",
            "range": "stddev: 5.180115921918647e-7",
            "extra": "mean: 2.2771791114362894 usec\nrounds: 29959"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4756.822454943643,
            "unit": "iter/sec",
            "range": "stddev: 0.000013518403935001384",
            "extra": "mean: 210.22436920274916 usec\nrounds: 3299"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 99291.24171365995,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015718118536534534",
            "extra": "mean: 10.071381752721352 usec\nrounds: 46944"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 104511.58668137155,
            "unit": "iter/sec",
            "range": "stddev: 0.000001241381631463285",
            "extra": "mean: 9.5683170809447 usec\nrounds: 43891"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 213851.547410539,
            "unit": "iter/sec",
            "range": "stddev: 9.098627987511372e-7",
            "extra": "mean: 4.676141052560456 usec\nrounds: 22403"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1301613.5597862822,
            "unit": "iter/sec",
            "range": "stddev: 4.0659306742543357e-7",
            "extra": "mean: 768.2771837166435 nsec\nrounds: 31048"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 356.40901162171343,
            "unit": "iter/sec",
            "range": "stddev: 0.0003933321892677652",
            "extra": "mean: 2.805765195020892 msec\nrounds: 241"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 229.0435781154675,
            "unit": "iter/sec",
            "range": "stddev: 0.0005734278643259374",
            "extra": "mean: 4.365981391959704 msec\nrounds: 199"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 309.8792420225621,
            "unit": "iter/sec",
            "range": "stddev: 0.00045905757240092795",
            "extra": "mean: 3.2270635279506417 msec\nrounds: 161"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 264.370281988776,
            "unit": "iter/sec",
            "range": "stddev: 0.0005140473052311744",
            "extra": "mean: 3.7825734136125617 msec\nrounds: 191"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 200.65740083268244,
            "unit": "iter/sec",
            "range": "stddev: 0.00018981395226830313",
            "extra": "mean: 4.983618824176074 msec\nrounds: 182"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "a9ddf93c2c431a0486973ab5f82761bfef4c842f",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-11T06:23:29Z",
          "url": "https://github.com/stormsia/maily/commit/a9ddf93c2c431a0486973ab5f82761bfef4c842f"
        },
        "date": 1797011472337,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 56697.89226893611,
            "unit": "iter/sec",
            "range": "stddev: 0.000003621302882281896",
            "extra": "mean: 17.63733994302085 usec\nrounds: 706"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57569.02126530694,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028569227853284485",
            "extra": "mean: 17.370453379631 usec\nrounds: 14972"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73089.55221022227,
            "unit": "iter/sec",
            "range": "stddev: 0.000002228952043814762",
            "extra": "mean: 13.681846033531183 usec\nrounds: 26876"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48644.70108938796,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028203628763838437",
            "extra": "mean: 20.557223656538287 usec\nrounds: 31839"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 471745.43803757674,
            "unit": "iter/sec",
            "range": "stddev: 5.823852988511593e-7",
            "extra": "mean: 2.119787324621347 usec\nrounds: 32157"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4873.539673707632,
            "unit": "iter/sec",
            "range": "stddev: 0.000010216525359536246",
            "extra": "mean: 205.18967053760176 usec\nrounds: 3272"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 99128.30002013916,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010127889009450224",
            "extra": "mean: 10.087936540794479 usec\nrounds: 48929"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102957.74648026025,
            "unit": "iter/sec",
            "range": "stddev: 0.000001182753930219957",
            "extra": "mean: 9.71272229809077 usec\nrounds: 45430"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 216557.5379962773,
            "unit": "iter/sec",
            "range": "stddev: 8.32354726530492e-7",
            "extra": "mean: 4.617710421223898 usec\nrounds: 24805"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1261535.811559152,
            "unit": "iter/sec",
            "range": "stddev: 7.62319539834385e-7",
            "extra": "mean: 792.6845919372548 nsec\nrounds: 36429"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 288.18749608816705,
            "unit": "iter/sec",
            "range": "stddev: 0.0005277174507406763",
            "extra": "mean: 3.469963178742715 msec\nrounds: 207"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 203.28296672943986,
            "unit": "iter/sec",
            "range": "stddev: 0.00035486137257273204",
            "extra": "mean: 4.919251308108629 msec\nrounds: 185"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 266.9368788610007,
            "unit": "iter/sec",
            "range": "stddev: 0.0004501616396701789",
            "extra": "mean: 3.7462039875004294 msec\nrounds: 160"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 242.5398398818107,
            "unit": "iter/sec",
            "range": "stddev: 0.0007701247759457113",
            "extra": "mean: 4.12303397448971 msec\nrounds: 196"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 196.1357563021042,
            "unit": "iter/sec",
            "range": "stddev: 0.00016378778158301517",
            "extra": "mean: 5.0985094143656235 msec\nrounds: 181"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "ff609967c971971537872fa2ffafafa1de281f9c",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-12T15:19:46Z",
          "url": "https://github.com/stormsia/maily/commit/ff609967c971971537872fa2ffafafa1de281f9c"
        },
        "date": 1797093701935,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89231.97618814098,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022772071471721677",
            "extra": "mean: 11.206744966530295 usec\nrounds: 745"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85604.36673596717,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012457705287786842",
            "extra": "mean: 11.681647071630566 usec\nrounds: 18406"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 100973.53343250723,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015388544256951823",
            "extra": "mean: 9.903585286221764 usec\nrounds: 31236"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 67593.0608560617,
            "unit": "iter/sec",
            "range": "stddev: 0.000001931511530573856",
            "extra": "mean: 14.794418056159396 usec\nrounds: 40662"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 561255.343411361,
            "unit": "iter/sec",
            "range": "stddev: 4.324473613981827e-7",
            "extra": "mean: 1.7817202307988893 usec\nrounds: 31022"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6102.4811116347855,
            "unit": "iter/sec",
            "range": "stddev: 0.000004215802684882395",
            "extra": "mean: 163.86777471435897 usec\nrounds: 4026"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128608.64930191853,
            "unit": "iter/sec",
            "range": "stddev: 8.84553090217232e-7",
            "extra": "mean: 7.775526804985132 usec\nrounds: 57452"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 133326.96455255104,
            "unit": "iter/sec",
            "range": "stddev: 8.095627275778857e-7",
            "extra": "mean: 7.500358261031649 usec\nrounds: 51870"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 272652.0564105326,
            "unit": "iter/sec",
            "range": "stddev: 5.360164741787697e-7",
            "extra": "mean: 3.6676781872288484 usec\nrounds: 26677"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1682862.3074320501,
            "unit": "iter/sec",
            "range": "stddev: 2.867963116399493e-7",
            "extra": "mean: 594.2256806060038 nsec\nrounds: 33317"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 447.28167030010445,
            "unit": "iter/sec",
            "range": "stddev: 0.0003271920462139492",
            "extra": "mean: 2.235727655302861 msec\nrounds: 264"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 307.6604661488098,
            "unit": "iter/sec",
            "range": "stddev: 0.00021488886070905928",
            "extra": "mean: 3.2503363611115312 msec\nrounds: 108"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 378.14155231932665,
            "unit": "iter/sec",
            "range": "stddev: 0.00030539360962417205",
            "extra": "mean: 2.6445123363632272 msec\nrounds: 220"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 357.9831956202265,
            "unit": "iter/sec",
            "range": "stddev: 0.0004133828102624276",
            "extra": "mean: 2.793427211764626 msec\nrounds: 255"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 259.98587834590984,
            "unit": "iter/sec",
            "range": "stddev: 0.00018265638857062333",
            "extra": "mean: 3.846362757709114 msec\nrounds: 227"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "a787fd1e58eeb434a074f0f874e4af765a6b9650",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-13T06:14:02Z",
          "url": "https://github.com/stormsia/maily/commit/a787fd1e58eeb434a074f0f874e4af765a6b9650"
        },
        "date": 1797176639057,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 122117.84799286375,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013453503365449138",
            "extra": "mean: 8.188811188831606 usec\nrounds: 858"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 121685.94201028199,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013818284901425627",
            "extra": "mean: 8.21787614476867 usec\nrounds: 20419"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 134442.47051211965,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012015191833580869",
            "extra": "mean: 7.438125736538385 usec\nrounds: 40052"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 91452.42139497222,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017147492989620704",
            "extra": "mean: 10.93464759867995 usec\nrounds: 55136"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 829457.2802897515,
            "unit": "iter/sec",
            "range": "stddev: 2.739743959083158e-7",
            "extra": "mean: 1.2056075988032482 usec\nrounds: 32663"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8298.166638792338,
            "unit": "iter/sec",
            "range": "stddev: 0.000024100794361014768",
            "extra": "mean: 120.50854646919139 usec\nrounds: 4928"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 146044.41362707014,
            "unit": "iter/sec",
            "range": "stddev: 6.53966755858892e-7",
            "extra": "mean: 6.84723212045301 usec\nrounds: 63760"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 182043.56507543425,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011984671087919465",
            "extra": "mean: 5.493190597457401 usec\nrounds: 61260"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 358864.5399851348,
            "unit": "iter/sec",
            "range": "stddev: 5.83300756094974e-7",
            "extra": "mean: 2.7865667642766345 usec\nrounds: 24931"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1993201.9734562004,
            "unit": "iter/sec",
            "range": "stddev: 2.6053276725360394e-7",
            "extra": "mean: 501.7053029834232 nsec\nrounds: 29342"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 598.7320336197018,
            "unit": "iter/sec",
            "range": "stddev: 0.00027432097449318123",
            "extra": "mean: 1.6701962544986737 msec\nrounds: 389"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 402.166610969609,
            "unit": "iter/sec",
            "range": "stddev: 0.00023171606352018364",
            "extra": "mean: 2.4865316332179757 msec\nrounds: 289"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 562.9074950539641,
            "unit": "iter/sec",
            "range": "stddev: 0.00019162574479521737",
            "extra": "mean: 1.7764908244899693 msec\nrounds: 245"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 467.0752804480151,
            "unit": "iter/sec",
            "range": "stddev: 0.00027449165598885614",
            "extra": "mean: 2.1409824965277706 msec\nrounds: 288"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 338.9955456940281,
            "unit": "iter/sec",
            "range": "stddev: 0.00016557266839079804",
            "extra": "mean: 2.949891267605574 msec\nrounds: 284"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "27c5469ce426184cf13d85e6dfee2959e0fa747d",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-14T10:27:20Z",
          "url": "https://github.com/stormsia/maily/commit/27c5469ce426184cf13d85e6dfee2959e0fa747d"
        },
        "date": 1797267745986,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 86545.69291369969,
            "unit": "iter/sec",
            "range": "stddev: 0.000002486338756233182",
            "extra": "mean: 11.554590024452919 usec\nrounds: 822"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85035.51680437133,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012477064590802887",
            "extra": "mean: 11.75979211487069 usec\nrounds: 20266"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 100891.29447407444,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016214843832091998",
            "extra": "mean: 9.911657940487276 usec\nrounds: 20131"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 68213.37348199314,
            "unit": "iter/sec",
            "range": "stddev: 0.000002134929819362227",
            "extra": "mean: 14.659881911044591 usec\nrounds: 38869"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 574581.3855420314,
            "unit": "iter/sec",
            "range": "stddev: 6.609108099735088e-7",
            "extra": "mean: 1.7403974879148754 usec\nrounds: 30572"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5959.511986026311,
            "unit": "iter/sec",
            "range": "stddev: 0.000017946587888752996",
            "extra": "mean: 167.79897453764178 usec\nrounds: 3731"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128421.99231839154,
            "unit": "iter/sec",
            "range": "stddev: 9.054730948494441e-7",
            "extra": "mean: 7.786828267861938 usec\nrounds: 54684"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 134404.4638358362,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010872607223729782",
            "extra": "mean: 7.440229077669743 usec\nrounds: 51978"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 271302.81547038694,
            "unit": "iter/sec",
            "range": "stddev: 0.000001006337422618704",
            "extra": "mean: 3.685918254354243 usec\nrounds: 24564"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1664948.8507933223,
            "unit": "iter/sec",
            "range": "stddev: 3.352567936133098e-7",
            "extra": "mean: 600.6190517645725 nsec\nrounds: 34443"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 471.34503183025055,
            "unit": "iter/sec",
            "range": "stddev: 0.00024628689997786135",
            "extra": "mean: 2.121588077669902 msec\nrounds: 309"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 299.87527199612606,
            "unit": "iter/sec",
            "range": "stddev: 0.0004125059783988704",
            "extra": "mean: 3.334719776470661 msec\nrounds: 255"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 406.9412070915698,
            "unit": "iter/sec",
            "range": "stddev: 0.0004226608627405001",
            "extra": "mean: 2.457357432900572 msec\nrounds: 231"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 346.844128241583,
            "unit": "iter/sec",
            "range": "stddev: 0.0004097997859282607",
            "extra": "mean: 2.8831394813277114 msec\nrounds: 241"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 262.72655671729444,
            "unit": "iter/sec",
            "range": "stddev: 0.00012133789306300505",
            "extra": "mean: 3.8062387468353442 msec\nrounds: 237"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8f7e47302621d1ffcd32d3a0aeef71b31672fb4",
          "message": "Merge pull request #54 from stormsia/dependabot/npm_and_yarn/site/site-dependencies-4a33c1dbda\n\ndeps(site): bump the site-dependencies group in /site with 2 updates",
          "timestamp": "2026-12-14T21:40:26+03:00",
          "tree_id": "8340d1374b6fe70d645fcdb11245b4431b0b1c41",
          "url": "https://github.com/stormsia/maily/commit/d8f7e47302621d1ffcd32d3a0aeef71b31672fb4"
        },
        "date": 1797273668394,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60109.768957096894,
            "unit": "iter/sec",
            "range": "stddev: 0.000003172082910944616",
            "extra": "mean: 16.636230971271008 usec\nrounds: 762"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59148.34072482008,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025158686324722616",
            "extra": "mean: 16.90664501735339 usec\nrounds: 16136"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 71028.20491265182,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022333819835106563",
            "extra": "mean: 14.078914161349953 usec\nrounds: 27109"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 47394.32527122556,
            "unit": "iter/sec",
            "range": "stddev: 0.000003080575953327044",
            "extra": "mean: 21.099572454661114 usec\nrounds: 32855"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 463554.63283156755,
            "unit": "iter/sec",
            "range": "stddev: 4.471167089654217e-7",
            "extra": "mean: 2.157243028489696 usec\nrounds: 32597"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4898.880527122175,
            "unit": "iter/sec",
            "range": "stddev: 0.00000811454486386311",
            "extra": "mean: 204.12826858372998 usec\nrounds: 3269"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98825.82523607592,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010709008776165478",
            "extra": "mean: 10.11881254329212 usec\nrounds: 51932"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102979.68723533158,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013118667441493323",
            "extra": "mean: 9.71065291463526 usec\nrounds: 47193"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 213000.93661872056,
            "unit": "iter/sec",
            "range": "stddev: 9.100890516412414e-7",
            "extra": "mean: 4.694815036377218 usec\nrounds: 24567"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1162405.6113606489,
            "unit": "iter/sec",
            "range": "stddev: 4.5181687334599757e-7",
            "extra": "mean: 860.2849041905899 nsec\nrounds: 33506"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 286.455948948803,
            "unit": "iter/sec",
            "range": "stddev: 0.0006495505553451998",
            "extra": "mean: 3.4909381483249478 msec\nrounds: 209"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 183.28369274202467,
            "unit": "iter/sec",
            "range": "stddev: 0.0007270941162795551",
            "extra": "mean: 5.456022764706728 msec\nrounds: 170"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 249.94425420946772,
            "unit": "iter/sec",
            "range": "stddev: 0.0006169489298084135",
            "extra": "mean: 4.000892131578837 msec\nrounds: 152"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 218.97898958611722,
            "unit": "iter/sec",
            "range": "stddev: 0.0005990953145716866",
            "extra": "mean: 4.5666481605840685 msec\nrounds: 137"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 184.51416131935835,
            "unit": "iter/sec",
            "range": "stddev: 0.00024914326934966444",
            "extra": "mean: 5.419638215568686 msec\nrounds: 167"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "caebf5b0dc04f620889f0ec1484f5bd7d3255b1c",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-15T08:15:48Z",
          "url": "https://github.com/stormsia/maily/commit/caebf5b0dc04f620889f0ec1484f5bd7d3255b1c"
        },
        "date": 1797369805743,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 120121.60002101227,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014860969628863658",
            "extra": "mean: 8.324897435807339 usec\nrounds: 858"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 118872.33908698587,
            "unit": "iter/sec",
            "range": "stddev: 7.885454064415247e-7",
            "extra": "mean: 8.412385990556148 usec\nrounds: 23270"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 134306.0969513878,
            "unit": "iter/sec",
            "range": "stddev: 0.000002028721126971778",
            "extra": "mean: 7.445678362330423 usec\nrounds: 28358"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 89379.02310904115,
            "unit": "iter/sec",
            "range": "stddev: 0.00000411730175576527",
            "extra": "mean: 11.188307560488932 usec\nrounds: 49018"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 807362.9785469386,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013234670228167868",
            "extra": "mean: 1.2386002660163613 usec\nrounds: 28569"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8463.16588159475,
            "unit": "iter/sec",
            "range": "stddev: 0.000004544836684280639",
            "extra": "mean: 118.15909247090944 usec\nrounds: 4715"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 143997.28968453736,
            "unit": "iter/sec",
            "range": "stddev: 8.304582239349175e-7",
            "extra": "mean: 6.944575152704291 usec\nrounds: 61069"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 185002.75841689672,
            "unit": "iter/sec",
            "range": "stddev: 9.000600635944724e-7",
            "extra": "mean: 5.405324810057901 usec\nrounds: 51467"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 370432.9019691131,
            "unit": "iter/sec",
            "range": "stddev: 4.337575593534019e-7",
            "extra": "mean: 2.6995442215966565 usec\nrounds: 24479"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2151039.861716713,
            "unit": "iter/sec",
            "range": "stddev: 2.695891595194236e-7",
            "extra": "mean: 464.8914312549814 nsec\nrounds: 29806"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 612.6706485240528,
            "unit": "iter/sec",
            "range": "stddev: 0.00021108562783427273",
            "extra": "mean: 1.6321983147210308 msec\nrounds: 394"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 400.1408725220388,
            "unit": "iter/sec",
            "range": "stddev: 0.0003107619284338368",
            "extra": "mean: 2.4991198567072708 msec\nrounds: 328"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 527.8703195579594,
            "unit": "iter/sec",
            "range": "stddev: 0.00020935133711908176",
            "extra": "mean: 1.8944046727942647 msec\nrounds: 272"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 484.7544844346469,
            "unit": "iter/sec",
            "range": "stddev: 0.0002974563476410704",
            "extra": "mean: 2.0628999464878945 msec\nrounds: 299"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 341.3739915438729,
            "unit": "iter/sec",
            "range": "stddev: 0.00010036187338380797",
            "extra": "mean: 2.929338569342889 msec\nrounds: 274"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "a4b306c901b2cfdd5c9a63288620433f201ef10a",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-16T04:04:53Z",
          "url": "https://github.com/stormsia/maily/commit/a4b306c901b2cfdd5c9a63288620433f201ef10a"
        },
        "date": 1797427066886,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 103840.22482273221,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019243481165057617",
            "extra": "mean: 9.630179457980956 usec\nrounds: 886"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 101427.91627832528,
            "unit": "iter/sec",
            "range": "stddev: 0.000001614631035955461",
            "extra": "mean: 9.859218612516205 usec\nrounds: 22286"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 115444.5971712468,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014782359457806083",
            "extra": "mean: 8.662163708853626 usec\nrounds: 32680"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 76358.52254389969,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018958127331329038",
            "extra": "mean: 13.09611509867919 usec\nrounds: 32685"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 743057.1466159634,
            "unit": "iter/sec",
            "range": "stddev: 4.1483131638969707e-7",
            "extra": "mean: 1.345791510860514 usec\nrounds: 30227"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7434.469577481201,
            "unit": "iter/sec",
            "range": "stddev: 0.0000046143552996500495",
            "extra": "mean: 134.508587274198 usec\nrounds: 4715"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 120484.21743908705,
            "unit": "iter/sec",
            "range": "stddev: 9.034080671167876e-7",
            "extra": "mean: 8.299842263619032 usec\nrounds: 55149"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 154307.34832435407,
            "unit": "iter/sec",
            "range": "stddev: 8.447475612106653e-7",
            "extra": "mean: 6.480572771544229 usec\nrounds: 51696"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 330074.5972121083,
            "unit": "iter/sec",
            "range": "stddev: 5.708714092090838e-7",
            "extra": "mean: 3.029618178576138 usec\nrounds: 22686"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2093141.314897188,
            "unit": "iter/sec",
            "range": "stddev: 2.76026663630857e-7",
            "extra": "mean: 477.75082976140027 nsec\nrounds: 31633"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 485.4397128313116,
            "unit": "iter/sec",
            "range": "stddev: 0.0002896457263919411",
            "extra": "mean: 2.0599880346985455 msec\nrounds: 317"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 317.4506405911823,
            "unit": "iter/sec",
            "range": "stddev: 0.00044083523548100323",
            "extra": "mean: 3.1500960216609393 msec\nrounds: 277"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 445.0072192534748,
            "unit": "iter/sec",
            "range": "stddev: 0.00023601853483396192",
            "extra": "mean: 2.2471545555543067 msec\nrounds: 243"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 375.64970026143664,
            "unit": "iter/sec",
            "range": "stddev: 0.0003252466552934513",
            "extra": "mean: 2.6620545665390956 msec\nrounds: 263"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 273.7623537458945,
            "unit": "iter/sec",
            "range": "stddev: 0.00007791878148837521",
            "extra": "mean: 3.6528031934156937 msec\nrounds: 243"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "7af390a29b93ceff6337a6f31b5226c0885a06ed",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-17T02:59:49Z",
          "url": "https://github.com/stormsia/maily/commit/7af390a29b93ceff6337a6f31b5226c0885a06ed"
        },
        "date": 1797495181259,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89394.27021165831,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019469581768096886",
            "extra": "mean: 11.18639928076269 usec\nrounds: 834"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 85841.76984446561,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032120986419156487",
            "extra": "mean: 11.649340429628525 usec\nrounds: 20903"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 98575.91321798487,
            "unit": "iter/sec",
            "range": "stddev: 0.000003985188220627943",
            "extra": "mean: 10.144465999403524 usec\nrounds: 30573"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 68112.4869393354,
            "unit": "iter/sec",
            "range": "stddev: 0.0000020482613742112913",
            "extra": "mean: 14.681595768051357 usec\nrounds: 45511"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 585679.869286097,
            "unit": "iter/sec",
            "range": "stddev: 3.444917490965846e-7",
            "extra": "mean: 1.7074174005996319 usec\nrounds: 33608"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6183.313279983393,
            "unit": "iter/sec",
            "range": "stddev: 0.000006472166865384635",
            "extra": "mean: 161.7255918824617 usec\nrounds: 4016"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 129237.13886706012,
            "unit": "iter/sec",
            "range": "stddev: 9.293069847149302e-7",
            "extra": "mean: 7.737713855060276 usec\nrounds: 60043"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 135788.6023345358,
            "unit": "iter/sec",
            "range": "stddev: 8.254244583745542e-7",
            "extra": "mean: 7.364388341934241 usec\nrounds: 55258"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 271405.5150427357,
            "unit": "iter/sec",
            "range": "stddev: 6.31969954077307e-7",
            "extra": "mean: 3.6845235066153292 usec\nrounds: 26099"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1666994.6369618464,
            "unit": "iter/sec",
            "range": "stddev: 3.5339405138098027e-7",
            "extra": "mean: 599.8819539230993 nsec\nrounds: 35969"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 451.53166671182044,
            "unit": "iter/sec",
            "range": "stddev: 0.000303890545908269",
            "extra": "mean: 2.2146840935482532 msec\nrounds: 310"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 287.23862897487277,
            "unit": "iter/sec",
            "range": "stddev: 0.0003691849614241339",
            "extra": "mean: 3.4814258916668153 msec\nrounds: 240"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 404.46786274617114,
            "unit": "iter/sec",
            "range": "stddev: 0.0003426024467270076",
            "extra": "mean: 2.4723843155557765 msec\nrounds: 225"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 350.7087594253305,
            "unit": "iter/sec",
            "range": "stddev: 0.00044512351017856624",
            "extra": "mean: 2.85136875862067 msec\nrounds: 261"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 263.03739511078885,
            "unit": "iter/sec",
            "range": "stddev: 0.0000877419926871662",
            "extra": "mean: 3.8017408117154194 msec\nrounds: 239"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "3293459e366edb22efa1e0c190cbcf2e3b34480b",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-18T06:10:37Z",
          "url": "https://github.com/stormsia/maily/commit/3293459e366edb22efa1e0c190cbcf2e3b34480b"
        },
        "date": 1797580462862,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 108065.45631572921,
            "unit": "iter/sec",
            "range": "stddev: 0.00000230123870424086",
            "extra": "mean: 9.253650834345732 usec\nrounds: 779"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 95631.62971782438,
            "unit": "iter/sec",
            "range": "stddev: 0.000002727898207104529",
            "extra": "mean: 10.456791366524355 usec\nrounds: 20270"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 108460.88843301918,
            "unit": "iter/sec",
            "range": "stddev: 0.00000191155197722195",
            "extra": "mean: 9.219913412543706 usec\nrounds: 25327"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 78938.10222799686,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019893318858772713",
            "extra": "mean: 12.6681535503818 usec\nrounds: 36151"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 765610.4368323566,
            "unit": "iter/sec",
            "range": "stddev: 6.202236296308669e-7",
            "extra": "mean: 1.3061472935732288 usec\nrounds: 28691"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7982.989723806516,
            "unit": "iter/sec",
            "range": "stddev: 0.000005365670812375178",
            "extra": "mean: 125.26635190545775 usec\nrounds: 4146"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 125417.7134203955,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012075123360826604",
            "extra": "mean: 7.973355379618804 usec\nrounds: 48247"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 156977.82251565918,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013257540747515845",
            "extra": "mean: 6.370326610309847 usec\nrounds: 51217"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 347919.3932771434,
            "unit": "iter/sec",
            "range": "stddev: 8.135148618578859e-7",
            "extra": "mean: 2.8742289717763057 usec\nrounds: 21697"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2169327.3105020914,
            "unit": "iter/sec",
            "range": "stddev: 3.9176385745681733e-7",
            "extra": "mean: 460.9723922982142 nsec\nrounds: 26623"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 399.7224763743974,
            "unit": "iter/sec",
            "range": "stddev: 0.0002489329459758853",
            "extra": "mean: 2.5017357269230884 msec\nrounds: 260"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 260.38699207882934,
            "unit": "iter/sec",
            "range": "stddev: 0.0004429491988113396",
            "extra": "mean: 3.8404376194693355 msec\nrounds: 226"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 367.0513457390428,
            "unit": "iter/sec",
            "range": "stddev: 0.000242706413847697",
            "extra": "mean: 2.7244144766355265 msec\nrounds: 214"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 300.38801224482347,
            "unit": "iter/sec",
            "range": "stddev: 0.0003810627823983975",
            "extra": "mean: 3.3290276550216524 msec\nrounds: 229"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 282.8631280893942,
            "unit": "iter/sec",
            "range": "stddev: 0.00012818878795856333",
            "extra": "mean: 3.5352787291667314 msec\nrounds: 240"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "ac05588261ced0ce5457658ba7867e11e513d37d",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-19T07:24:09Z",
          "url": "https://github.com/stormsia/maily/commit/ac05588261ced0ce5457658ba7867e11e513d37d"
        },
        "date": 1797665800073,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 88281.88626042385,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019830584116347925",
            "extra": "mean: 11.327351989853133 usec\nrounds: 804"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 87305.29593143653,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012626639430453217",
            "extra": "mean: 11.454058878459445 usec\nrounds: 19277"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 103015.93467958327,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015944259905323646",
            "extra": "mean: 9.707236100030164 usec\nrounds: 21241"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 68404.93790663645,
            "unit": "iter/sec",
            "range": "stddev: 0.0000025644128208658298",
            "extra": "mean: 14.618827684119319 usec\nrounds: 45080"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 546211.1546420124,
            "unit": "iter/sec",
            "range": "stddev: 3.1518619705773946e-7",
            "extra": "mean: 1.8307938084043731 usec\nrounds: 31107"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6277.880136226752,
            "unit": "iter/sec",
            "range": "stddev: 0.0000075959359654001954",
            "extra": "mean: 159.28943820215056 usec\nrounds: 3827"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128025.82008599253,
            "unit": "iter/sec",
            "range": "stddev: 9.109962190923024e-7",
            "extra": "mean: 7.810924384849236 usec\nrounds: 56285"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 136836.9140849736,
            "unit": "iter/sec",
            "range": "stddev: 8.299099177551539e-7",
            "extra": "mean: 7.307969539411094 usec\nrounds: 53085"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 271553.91606716055,
            "unit": "iter/sec",
            "range": "stddev: 5.957732536508847e-7",
            "extra": "mean: 3.682509957811401 usec\nrounds: 24704"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1678629.737911979,
            "unit": "iter/sec",
            "range": "stddev: 4.0662634364184965e-7",
            "extra": "mean: 595.723986901295 nsec\nrounds: 34694"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 484.29464250871933,
            "unit": "iter/sec",
            "range": "stddev: 0.0003077602772927253",
            "extra": "mean: 2.0648586877192137 msec\nrounds: 285"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 307.6194777745704,
            "unit": "iter/sec",
            "range": "stddev: 0.0003580708074033569",
            "extra": "mean: 3.2507694481323433 msec\nrounds: 241"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 420.0891530435553,
            "unit": "iter/sec",
            "range": "stddev: 0.00028427451651436876",
            "extra": "mean: 2.380447085469781 msec\nrounds: 234"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 376.3271232677488,
            "unit": "iter/sec",
            "range": "stddev: 0.0004101754918516175",
            "extra": "mean: 2.6572626265062516 msec\nrounds: 249"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 258.4974890364427,
            "unit": "iter/sec",
            "range": "stddev: 0.00020751449054464988",
            "extra": "mean: 3.868509530701945 msec\nrounds: 228"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "db99dc608ae6a653e863b5b2e9bf084b7525aeed",
          "message": "Merge pull request #55 from stormsia/dependabot/npm_and_yarn/site/site-dependencies-549419b017\n\ndeps(site): bump the site-dependencies group in /site with 5 updates",
          "timestamp": "2026-12-19T19:57:32+03:00",
          "tree_id": "4236876306e2d9099393165c4bb4fde743375316",
          "url": "https://github.com/stormsia/maily/commit/db99dc608ae6a653e863b5b2e9bf084b7525aeed"
        },
        "date": 1797699501688,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 67114.47276377087,
            "unit": "iter/sec",
            "range": "stddev: 0.000003173201219932614",
            "extra": "mean: 14.899915902189894 usec\nrounds: 654"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 63877.15979069966,
            "unit": "iter/sec",
            "range": "stddev: 0.000002056815160214011",
            "extra": "mean: 15.655047958873043 usec\nrounds: 13032"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 78254.36962196909,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019391314544162436",
            "extra": "mean: 12.778839122093707 usec\nrounds: 29799"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 51689.777988417045,
            "unit": "iter/sec",
            "range": "stddev: 0.000002607187807635997",
            "extra": "mean: 19.346184853494364 usec\nrounds: 27465"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 486890.3440701001,
            "unit": "iter/sec",
            "range": "stddev: 3.663085129144084e-7",
            "extra": "mean: 2.053850548032279 usec\nrounds: 30197"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5048.601130742944,
            "unit": "iter/sec",
            "range": "stddev: 0.0000051853029776839616",
            "extra": "mean: 198.07466941894089 usec\nrounds: 3270"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 92529.47572640516,
            "unit": "iter/sec",
            "range": "stddev: 0.0000043003974908317156",
            "extra": "mean: 10.807366973058832 usec\nrounds: 47870"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 109125.63397798632,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011446684439926796",
            "extra": "mean: 9.163749740063162 usec\nrounds: 43279"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 225303.76403041443,
            "unit": "iter/sec",
            "range": "stddev: 6.946421681416598e-7",
            "extra": "mean: 4.4384522571269915 usec\nrounds: 24035"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1236447.4612033057,
            "unit": "iter/sec",
            "range": "stddev: 3.4935195631026466e-7",
            "extra": "mean: 808.7686952964455 nsec\nrounds: 38499"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 289.3184347037988,
            "unit": "iter/sec",
            "range": "stddev: 0.0003660522071725989",
            "extra": "mean: 3.456399178378625 msec\nrounds: 185"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 179.77819203448936,
            "unit": "iter/sec",
            "range": "stddev: 0.000794339712364868",
            "extra": "mean: 5.562409926828923 msec\nrounds: 164"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 240.36250101822932,
            "unit": "iter/sec",
            "range": "stddev: 0.0006956746965421956",
            "extra": "mean: 4.160382737589168 msec\nrounds: 141"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 225.91571720312146,
            "unit": "iter/sec",
            "range": "stddev: 0.0005333573147920894",
            "extra": "mean: 4.426429521505568 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 187.7214084845516,
            "unit": "iter/sec",
            "range": "stddev: 0.0004337193861614523",
            "extra": "mean: 5.3270429199996885 msec\nrounds: 175"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "0fa4ab1e40dba7cc500064f6c624671342891a70",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-20T05:52:58Z",
          "url": "https://github.com/stormsia/maily/commit/0fa4ab1e40dba7cc500064f6c624671342891a70"
        },
        "date": 1797752767969,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89035.97193855049,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022535829212712865",
            "extra": "mean: 11.231415552920174 usec\nrounds: 823"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 88232.89902263311,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012828961019653566",
            "extra": "mean: 11.333640978332634 usec\nrounds: 19503"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 103958.79772912632,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015951126798419037",
            "extra": "mean: 9.619195506719757 usec\nrounds: 31380"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 69190.67643240505,
            "unit": "iter/sec",
            "range": "stddev: 0.000002009302720767409",
            "extra": "mean: 14.452814332245145 usec\nrounds: 39910"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 583310.047139402,
            "unit": "iter/sec",
            "range": "stddev: 4.0529810306628055e-7",
            "extra": "mean: 1.7143541499140604 usec\nrounds: 31097"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6195.89264116493,
            "unit": "iter/sec",
            "range": "stddev: 0.00000809971120785807",
            "extra": "mean: 161.39724458040052 usec\nrounds: 3921"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128331.59351445507,
            "unit": "iter/sec",
            "range": "stddev: 9.481830598319408e-7",
            "extra": "mean: 7.792313432836486 usec\nrounds: 58022"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 137027.57981042698,
            "unit": "iter/sec",
            "range": "stddev: 9.012892592128783e-7",
            "extra": "mean: 7.297800934552491 usec\nrounds: 57353"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 268982.5347737863,
            "unit": "iter/sec",
            "range": "stddev: 8.188757451577945e-7",
            "extra": "mean: 3.717713497052876 usec\nrounds: 26628"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1722547.635939797,
            "unit": "iter/sec",
            "range": "stddev: 4.058108672279058e-7",
            "extra": "mean: 580.5354691711701 nsec\nrounds: 37300"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 461.962605126209,
            "unit": "iter/sec",
            "range": "stddev: 0.0003232968225373882",
            "extra": "mean: 2.164677376271177 msec\nrounds: 295"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 301.9014671193818,
            "unit": "iter/sec",
            "range": "stddev: 0.0003629509899866553",
            "extra": "mean: 3.312338987755124 msec\nrounds: 245"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 417.32604332716426,
            "unit": "iter/sec",
            "range": "stddev: 0.00030373074204640603",
            "extra": "mean: 2.3962079913044065 msec\nrounds: 230"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 357.2340784462558,
            "unit": "iter/sec",
            "range": "stddev: 0.00045724782348099393",
            "extra": "mean: 2.7992850076044618 msec\nrounds: 263"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 256.3417307675465,
            "unit": "iter/sec",
            "range": "stddev: 0.000246411400459985",
            "extra": "mean: 3.9010425536480873 msec\nrounds: 233"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "e4abe243e389459d913e60a78a95df94e3608bbe",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-21T06:49:28Z",
          "url": "https://github.com/stormsia/maily/commit/e4abe243e389459d913e60a78a95df94e3608bbe"
        },
        "date": 1797842181076,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61460.507878887685,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024759797914327315",
            "extra": "mean: 16.27061074683228 usec\nrounds: 763"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 58840.34148488557,
            "unit": "iter/sec",
            "range": "stddev: 0.000002464181463134719",
            "extra": "mean: 16.995142699110133 usec\nrounds: 14464"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73094.72050552271,
            "unit": "iter/sec",
            "range": "stddev: 0.000002417645850380108",
            "extra": "mean: 13.680878633696185 usec\nrounds: 27520"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49127.08873267401,
            "unit": "iter/sec",
            "range": "stddev: 0.000002681102260241187",
            "extra": "mean: 20.355368612244032 usec\nrounds: 37709"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 447129.03305932804,
            "unit": "iter/sec",
            "range": "stddev: 4.580369639949379e-7",
            "extra": "mean: 2.236490869666505 usec\nrounds: 32748"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4783.566476401107,
            "unit": "iter/sec",
            "range": "stddev: 0.000006614447748628447",
            "extra": "mean: 209.04904425041985 usec\nrounds: 3322"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97054.1303267511,
            "unit": "iter/sec",
            "range": "stddev: 9.94844292146543e-7",
            "extra": "mean: 10.303528522004274 usec\nrounds: 48857"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102641.6922868579,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012310389485019276",
            "extra": "mean: 9.742629702609051 usec\nrounds: 52258"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 212718.83968065018,
            "unit": "iter/sec",
            "range": "stddev: 9.002765376619321e-7",
            "extra": "mean: 4.701041062001263 usec\nrounds: 24670"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1232785.0766393468,
            "unit": "iter/sec",
            "range": "stddev: 3.229862612528604e-7",
            "extra": "mean: 811.1714028255969 nsec\nrounds: 39941"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 308.41840237511525,
            "unit": "iter/sec",
            "range": "stddev: 0.00040831242952934273",
            "extra": "mean: 3.2423486805555317 msec\nrounds: 216"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 198.42433283546293,
            "unit": "iter/sec",
            "range": "stddev: 0.0005716752828539472",
            "extra": "mean: 5.039704484375 msec\nrounds: 192"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 288.712271471542,
            "unit": "iter/sec",
            "range": "stddev: 0.000513282176274299",
            "extra": "mean: 3.4636560299397203 msec\nrounds: 167"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 239.9812985240339,
            "unit": "iter/sec",
            "range": "stddev: 0.0006795869121906635",
            "extra": "mean: 4.166991370370683 msec\nrounds: 189"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 192.8821631567277,
            "unit": "iter/sec",
            "range": "stddev: 0.00037443705519474947",
            "extra": "mean: 5.184512573033741 msec\nrounds: 178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "ea6d8699c68f34c9e2c03e12690bd4029eac4924",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-22T05:21:39Z",
          "url": "https://github.com/stormsia/maily/commit/ea6d8699c68f34c9e2c03e12690bd4029eac4924"
        },
        "date": 1797928689421,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 67781.23020184839,
            "unit": "iter/sec",
            "range": "stddev: 0.000002587033077093399",
            "extra": "mean: 14.753346863461474 usec\nrounds: 542"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 64069.25806272183,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013837119268372275",
            "extra": "mean: 15.608109571380252 usec\nrounds: 14721"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 77879.64515863931,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019172948366362744",
            "extra": "mean: 12.84032558138933 usec\nrounds: 29154"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 51913.860817213725,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024207578114112736",
            "extra": "mean: 19.26267829551251 usec\nrounds: 33394"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 462928.61431162176,
            "unit": "iter/sec",
            "range": "stddev: 3.914779637296936e-7",
            "extra": "mean: 2.1601602689585464 usec\nrounds: 34804"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5029.5020293197695,
            "unit": "iter/sec",
            "range": "stddev: 0.000004601687773015941",
            "extra": "mean: 198.82684094179558 usec\nrounds: 3483"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 92433.20773934948,
            "unit": "iter/sec",
            "range": "stddev: 7.785587980648482e-7",
            "extra": "mean: 10.81862270559602 usec\nrounds: 51811"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 108802.76751016283,
            "unit": "iter/sec",
            "range": "stddev: 7.693614446281461e-7",
            "extra": "mean: 9.190942683572768 usec\nrounds: 46252"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 224944.691872487,
            "unit": "iter/sec",
            "range": "stddev: 6.493579521718271e-7",
            "extra": "mean: 4.4455372192861695 usec\nrounds: 26626"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1281029.2981830423,
            "unit": "iter/sec",
            "range": "stddev: 8.010315478207182e-7",
            "extra": "mean: 780.6222710271792 nsec\nrounds: 40537"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 351.4849693365548,
            "unit": "iter/sec",
            "range": "stddev: 0.0004026445180646323",
            "extra": "mean: 2.8450718728813618 msec\nrounds: 236"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 225.00915316626384,
            "unit": "iter/sec",
            "range": "stddev: 0.0009367405390798912",
            "extra": "mean: 4.444263648515132 msec\nrounds: 202"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 330.6462014911298,
            "unit": "iter/sec",
            "range": "stddev: 0.00030111027624373177",
            "extra": "mean: 3.0243807292817997 msec\nrounds: 181"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 271.893657332875,
            "unit": "iter/sec",
            "range": "stddev: 0.0005279953333618844",
            "extra": "mean: 3.677908524271738 msec\nrounds: 206"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 202.23389019943352,
            "unit": "iter/sec",
            "range": "stddev: 0.00025935692277242664",
            "extra": "mean: 4.944769637837887 msec\nrounds: 185"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "acf62f06051f7c297b6d9868caadcd9143d62981",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-23T06:58:51Z",
          "url": "https://github.com/stormsia/maily/commit/acf62f06051f7c297b6d9868caadcd9143d62981"
        },
        "date": 1798014691127,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89458.65375314675,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018331443425602602",
            "extra": "mean: 11.17834841064579 usec\nrounds: 818"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 87530.55820902022,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010736359665627674",
            "extra": "mean: 11.42458154570466 usec\nrounds: 19486"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 102436.64499974198,
            "unit": "iter/sec",
            "range": "stddev: 0.000001596116002647166",
            "extra": "mean: 9.762131510676856 usec\nrounds: 25055"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 69376.1563694265,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019808567228354873",
            "extra": "mean: 14.414174153365055 usec\nrounds: 45414"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 574729.3241344102,
            "unit": "iter/sec",
            "range": "stddev: 4.03843094017555e-7",
            "extra": "mean: 1.7399494997163796 usec\nrounds: 31881"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6214.138176013339,
            "unit": "iter/sec",
            "range": "stddev: 0.000004865189825307277",
            "extra": "mean: 160.92336083867815 usec\nrounds: 3672"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128991.3889384755,
            "unit": "iter/sec",
            "range": "stddev: 7.406300497448103e-7",
            "extra": "mean: 7.752455479620937 usec\nrounds: 56929"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 131643.76026298813,
            "unit": "iter/sec",
            "range": "stddev: 9.95484126821107e-7",
            "extra": "mean: 7.596258250313378 usec\nrounds: 55907"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 275862.3717437715,
            "unit": "iter/sec",
            "range": "stddev: 6.108183661701599e-7",
            "extra": "mean: 3.6249960213088697 usec\nrounds: 25888"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1746324.1243323465,
            "unit": "iter/sec",
            "range": "stddev: 2.961928099913361e-7",
            "extra": "mean: 572.6313838688561 nsec\nrounds: 34266"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 485.0854894975118,
            "unit": "iter/sec",
            "range": "stddev: 0.000190521348195731",
            "extra": "mean: 2.061492297029696 msec\nrounds: 303"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 308.79434647720416,
            "unit": "iter/sec",
            "range": "stddev: 0.0002081581827660595",
            "extra": "mean: 3.2384012576921384 msec\nrounds: 260"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 412.1912165030463,
            "unit": "iter/sec",
            "range": "stddev: 0.00019258195356200067",
            "extra": "mean: 2.426058489270621 msec\nrounds: 233"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 362.00600967627275,
            "unit": "iter/sec",
            "range": "stddev: 0.000193721827819274",
            "extra": "mean: 2.7623850799998024 msec\nrounds: 250"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 251.67178165618483,
            "unit": "iter/sec",
            "range": "stddev: 0.0004098292863034134",
            "extra": "mean: 3.973429175965882 msec\nrounds: 233"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "b1857d82a7fea6e7f91100fa334e98ca3172d184",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-24T08:14:51Z",
          "url": "https://github.com/stormsia/maily/commit/b1857d82a7fea6e7f91100fa334e98ca3172d184"
        },
        "date": 1798101016344,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 100152.41635071415,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031276895263347797",
            "extra": "mean: 9.984781560318982 usec\nrounds: 705"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 99653.1431968921,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021133547880663352",
            "extra": "mean: 10.03480640870731 usec\nrounds: 18787"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 113851.36962697301,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018391675455939715",
            "extra": "mean: 8.783381379393488 usec\nrounds: 15166"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 75296.94686941348,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022836318700021187",
            "extra": "mean: 13.280750967689126 usec\nrounds: 30743"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 740824.330738464,
            "unit": "iter/sec",
            "range": "stddev: 5.219032183285588e-7",
            "extra": "mean: 1.3498476744185575 usec\nrounds: 30960"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7382.722900953013,
            "unit": "iter/sec",
            "range": "stddev: 0.00000659142229655953",
            "extra": "mean: 135.45137931032372 usec\nrounds: 4002"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 117497.07105492489,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012170169059286553",
            "extra": "mean: 8.510850449476672 usec\nrounds: 51949"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 147801.16984511653,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013331863588303935",
            "extra": "mean: 6.765846312636888 usec\nrounds: 46022"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 330620.28613065236,
            "unit": "iter/sec",
            "range": "stddev: 7.906127905084194e-7",
            "extra": "mean: 3.0246177925235553 usec\nrounds: 20829"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1965562.955921265,
            "unit": "iter/sec",
            "range": "stddev: 4.629713511847303e-7",
            "extra": "mean: 508.7600969419456 nsec\nrounds: 24760"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 360.6611243003845,
            "unit": "iter/sec",
            "range": "stddev: 0.00038900965787570986",
            "extra": "mean: 2.772685861110798 msec\nrounds: 252"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 233.55579144227627,
            "unit": "iter/sec",
            "range": "stddev: 0.0006974467913846227",
            "extra": "mean: 4.281632212263731 msec\nrounds: 212"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 342.96529974084194,
            "unit": "iter/sec",
            "range": "stddev: 0.0002976615005790031",
            "extra": "mean: 2.915746872221882 msec\nrounds: 180"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 297.55903654889147,
            "unit": "iter/sec",
            "range": "stddev: 0.0004621933025481563",
            "extra": "mean: 3.360677637614583 msec\nrounds: 218"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 251.5099712680292,
            "unit": "iter/sec",
            "range": "stddev: 0.00022934479598208315",
            "extra": "mean: 3.975985504504391 msec\nrounds: 222"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "9e2ce223f6c72e13c96b9bdcb01c4792a977b2b7",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-25T02:07:54Z",
          "url": "https://github.com/stormsia/maily/commit/9e2ce223f6c72e13c96b9bdcb01c4792a977b2b7"
        },
        "date": 1798188337243,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 116380.6052939999,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019014135452693614",
            "extra": "mean: 8.592496984130703 usec\nrounds: 829"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 115224.05392208854,
            "unit": "iter/sec",
            "range": "stddev: 0.000001100983763392756",
            "extra": "mean: 8.678743421717948 usec\nrounds: 19078"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 128461.49744309668,
            "unit": "iter/sec",
            "range": "stddev: 0.000002381401308082579",
            "extra": "mean: 7.784433623334961 usec\nrounds: 28391"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 79850.67581246232,
            "unit": "iter/sec",
            "range": "stddev: 0.00000627876025835764",
            "extra": "mean: 12.523375535964215 usec\nrounds: 12361"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 784850.5530911251,
            "unit": "iter/sec",
            "range": "stddev: 4.829898240780912e-7",
            "extra": "mean: 1.2741279165332955 usec\nrounds: 30387"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 8091.836508052177,
            "unit": "iter/sec",
            "range": "stddev: 0.000004798092077750201",
            "extra": "mean: 123.58134015744155 usec\nrounds: 4445"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 135368.39222401558,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010268328652081024",
            "extra": "mean: 7.3872488516014965 usec\nrounds: 56383"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 162853.93934571708,
            "unit": "iter/sec",
            "range": "stddev: 7.587872765248483e-7",
            "extra": "mean: 6.140471664471892 usec\nrounds: 54384"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 310575.1180301822,
            "unit": "iter/sec",
            "range": "stddev: 0.0000040521846491372935",
            "extra": "mean: 3.219832954882169 usec\nrounds: 23341"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1958833.7290003318,
            "unit": "iter/sec",
            "range": "stddev: 3.820610518096229e-7",
            "extra": "mean: 510.50785229757014 nsec\nrounds: 29036"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 560.3421630307159,
            "unit": "iter/sec",
            "range": "stddev: 0.0003020810958538428",
            "extra": "mean: 1.7846238708708122 msec\nrounds: 333"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 368.43658568859473,
            "unit": "iter/sec",
            "range": "stddev: 0.0005122482214575264",
            "extra": "mean: 2.7141712816902697 msec\nrounds: 284"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 522.4357901345215,
            "unit": "iter/sec",
            "range": "stddev: 0.0002539154278172369",
            "extra": "mean: 1.914110822580725 msec\nrounds: 248"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 434.34879256538716,
            "unit": "iter/sec",
            "range": "stddev: 0.0004948943127621309",
            "extra": "mean: 2.302297179402103 msec\nrounds: 301"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 318.4070450088596,
            "unit": "iter/sec",
            "range": "stddev: 0.0002794396965333896",
            "extra": "mean: 3.140634027027182 msec\nrounds: 259"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "52f28b4a996c70ef395cf83963c20e44c5164f8c",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-26T02:44:41Z",
          "url": "https://github.com/stormsia/maily/commit/52f28b4a996c70ef395cf83963c20e44c5164f8c"
        },
        "date": 1798273360881,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 60386.231016551894,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033246012431869595",
            "extra": "mean: 16.560066478166185 usec\nrounds: 707"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 59024.00879536083,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024538314256500653",
            "extra": "mean: 16.942258250656096 usec\nrounds: 15574"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 73017.48836975388,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021641248266259343",
            "extra": "mean: 13.695349187253491 usec\nrounds: 27627"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48136.252833809944,
            "unit": "iter/sec",
            "range": "stddev: 0.0000031528508066741497",
            "extra": "mean: 20.77436321128885 usec\nrounds: 31428"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 454140.8436016036,
            "unit": "iter/sec",
            "range": "stddev: 5.171233463251489e-7",
            "extra": "mean: 2.2019600617055555 usec\nrounds: 32976"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4734.588439645937,
            "unit": "iter/sec",
            "range": "stddev: 0.000007774615025431693",
            "extra": "mean: 211.2116000677732 usec\nrounds: 2953"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 98113.13620169657,
            "unit": "iter/sec",
            "range": "stddev: 0.000001434349794523342",
            "extra": "mean: 10.192315103904589 usec\nrounds: 51986"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102229.51888379699,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010663773868040433",
            "extra": "mean: 9.781910459117855 usec\nrounds: 50033"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 200566.28145898727,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024893960418732962",
            "extra": "mean: 4.985882934687028 usec\nrounds: 26498"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1206049.11456069,
            "unit": "iter/sec",
            "range": "stddev: 3.3478065665191063e-7",
            "extra": "mean: 829.1536289251832 nsec\nrounds: 36113"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 301.15690477694943,
            "unit": "iter/sec",
            "range": "stddev: 0.0005506103969132671",
            "extra": "mean: 3.3205282168132446 msec\nrounds: 226"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 203.76968781921656,
            "unit": "iter/sec",
            "range": "stddev: 0.0005887565985717742",
            "extra": "mean: 4.907501261361283 msec\nrounds: 176"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 278.796712760998,
            "unit": "iter/sec",
            "range": "stddev: 0.0004587123238038787",
            "extra": "mean: 3.586842865171308 msec\nrounds: 178"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 244.53865807469245,
            "unit": "iter/sec",
            "range": "stddev: 0.0005289500808195752",
            "extra": "mean: 4.089332982658953 msec\nrounds: 173"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 193.4231129966581,
            "unit": "iter/sec",
            "range": "stddev: 0.00028861458313220336",
            "extra": "mean: 5.170012955056088 msec\nrounds: 178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "157276367+stormsia@users.noreply.github.com",
            "name": "stormsia",
            "username": "stormsia"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b5a6f4e532b51740c959267d9b11e64be8e9788",
          "message": "Merge pull request #57 from stormsia/dependabot/npm_and_yarn/site/site-dependencies-eb11453853\n\ndeps(site): bump the site-dependencies group in /site with 4 updates",
          "timestamp": "2026-12-27T09:26:34+03:00",
          "tree_id": "79048923a8450eac0ed7a2f0f5354f2a31f2da28",
          "url": "https://github.com/stormsia/maily/commit/8b5a6f4e532b51740c959267d9b11e64be8e9788"
        },
        "date": 1798352842192,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 76778.91390427518,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028147524302998744",
            "extra": "mean: 13.024409296109075 usec\nrounds: 667"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 75829.68218051104,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022226044229111964",
            "extra": "mean: 13.187448123803554 usec\nrounds: 14255"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 84271.580201507,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022551411824458484",
            "extra": "mean: 11.866396685677879 usec\nrounds: 26371"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 56189.26146600518,
            "unit": "iter/sec",
            "range": "stddev: 0.000002685655261632514",
            "extra": "mean: 17.796994904533594 usec\nrounds: 38074"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 556802.3632925263,
            "unit": "iter/sec",
            "range": "stddev: 5.44207650670007e-7",
            "extra": "mean: 1.795969388647569 usec\nrounds: 30348"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 5535.383796942802,
            "unit": "iter/sec",
            "range": "stddev: 0.000006888078629780263",
            "extra": "mean: 180.6559466666613 usec\nrounds: 3600"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 89329.96273715975,
            "unit": "iter/sec",
            "range": "stddev: 0.0000012308033805250913",
            "extra": "mean: 11.19445222363243 usec\nrounds: 44520"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 114139.78839192326,
            "unit": "iter/sec",
            "range": "stddev: 0.000001309984243845821",
            "extra": "mean: 8.761186735043587 usec\nrounds: 48368"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 241901.23421438652,
            "unit": "iter/sec",
            "range": "stddev: 0.000001049437179102908",
            "extra": "mean: 4.133918552535137 usec\nrounds: 20725"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1448540.9676232242,
            "unit": "iter/sec",
            "range": "stddev: 4.061298443972851e-7",
            "extra": "mean: 690.349822580998 nsec\nrounds: 28989"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 324.41752575201843,
            "unit": "iter/sec",
            "range": "stddev: 0.00037344222204889395",
            "extra": "mean: 3.0824475270931884 msec\nrounds: 203"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 215.2702622544411,
            "unit": "iter/sec",
            "range": "stddev: 0.0005874522092534808",
            "extra": "mean: 4.645323462364898 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 296.04201082829854,
            "unit": "iter/sec",
            "range": "stddev: 0.0003775111081331593",
            "extra": "mean: 3.377898958333958 msec\nrounds: 168"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 260.20536201769187,
            "unit": "iter/sec",
            "range": "stddev: 0.0005394853222872475",
            "extra": "mean: 3.843118344087037 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 204.62817884117214,
            "unit": "iter/sec",
            "range": "stddev: 0.0001955967550760606",
            "extra": "mean: 4.886912475413163 msec\nrounds: 183"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "stormsia",
            "username": "stormsia",
            "email": "157276367+stormsia@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8b5a6f4e532b51740c959267d9b11e64be8e9788",
          "message": "Merge pull request #57 from stormsia/dependabot/npm_and_yarn/site/site-dependencies-eb11453853\n\ndeps(site): bump the site-dependencies group in /site with 4 updates",
          "timestamp": "2026-12-27T06:26:34Z",
          "url": "https://github.com/stormsia/maily/commit/8b5a6f4e532b51740c959267d9b11e64be8e9788"
        },
        "date": 1798360139854,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 89263.48961087593,
            "unit": "iter/sec",
            "range": "stddev: 0.000002300041448722222",
            "extra": "mean: 11.202788557329258 usec\nrounds: 804"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 87082.75767846307,
            "unit": "iter/sec",
            "range": "stddev: 0.00000193712010981137",
            "extra": "mean: 11.48332949781304 usec\nrounds: 17642"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 105211.3753945695,
            "unit": "iter/sec",
            "range": "stddev: 0.000001488541023682471",
            "extra": "mean: 9.50467567076036 usec\nrounds: 27395"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 70113.42998663663,
            "unit": "iter/sec",
            "range": "stddev: 0.000001940637563494326",
            "extra": "mean: 14.262602759422787 usec\nrounds: 36819"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 566538.8145560838,
            "unit": "iter/sec",
            "range": "stddev: 4.5105181473733336e-7",
            "extra": "mean: 1.7651041275672494 usec\nrounds: 30914"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6110.579171378607,
            "unit": "iter/sec",
            "range": "stddev: 0.0000080965662114984",
            "extra": "mean: 163.65060855178973 usec\nrounds: 3929"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 128783.30444678006,
            "unit": "iter/sec",
            "range": "stddev: 8.667812690351602e-7",
            "extra": "mean: 7.764981682181107 usec\nrounds: 57212"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 133416.17041362717,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013500174403500228",
            "extra": "mean: 7.495343307334653 usec\nrounds: 54642"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 197033.80735852956,
            "unit": "iter/sec",
            "range": "stddev: 0.0000017181985629122712",
            "extra": "mean: 5.075271159838906 usec\nrounds: 26099"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1559526.3593018092,
            "unit": "iter/sec",
            "range": "stddev: 4.5960728799681413e-7",
            "extra": "mean: 641.2203256684255 nsec\nrounds: 29352"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 435.9138654808573,
            "unit": "iter/sec",
            "range": "stddev: 0.00036868479242668187",
            "extra": "mean: 2.294031181818221 msec\nrounds: 253"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 291.61598900179945,
            "unit": "iter/sec",
            "range": "stddev: 0.00044719369584737573",
            "extra": "mean: 3.429167253218854 msec\nrounds: 233"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 399.5100587143867,
            "unit": "iter/sec",
            "range": "stddev: 0.00036604540787558813",
            "extra": "mean: 2.5030658882982193 msec\nrounds: 188"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 343.15862268380357,
            "unit": "iter/sec",
            "range": "stddev: 0.00037054862311151866",
            "extra": "mean: 2.9141042477065464 msec\nrounds: 218"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 257.006053496894,
            "unit": "iter/sec",
            "range": "stddev: 0.0002468368642361313",
            "extra": "mean: 3.890958934210805 msec\nrounds: 228"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "3b7688911c2740dfa962857f69e7be693417e5a5",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-28T09:18:43Z",
          "url": "https://github.com/stormsia/maily/commit/3b7688911c2740dfa962857f69e7be693417e5a5"
        },
        "date": 1798450293410,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 61045.570562704124,
            "unit": "iter/sec",
            "range": "stddev: 0.000002980807781279093",
            "extra": "mean: 16.381204906141893 usec\nrounds: 693"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57889.814085364786,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030555745379577604",
            "extra": "mean: 17.274196087853937 usec\nrounds: 14672"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74548.82447212773,
            "unit": "iter/sec",
            "range": "stddev: 0.000002536283587411596",
            "extra": "mean: 13.414027747330602 usec\nrounds: 27354"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49309.75682685912,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029256849859260013",
            "extra": "mean: 20.279962107931105 usec\nrounds: 31537"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 453198.7195922625,
            "unit": "iter/sec",
            "range": "stddev: 5.730843881790021e-7",
            "extra": "mean: 2.206537566786791 usec\nrounds: 32063"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4775.363760658661,
            "unit": "iter/sec",
            "range": "stddev: 0.00001153161071384017",
            "extra": "mean: 209.40813100740016 usec\nrounds: 3267"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 96315.34462927488,
            "unit": "iter/sec",
            "range": "stddev: 9.971824688706144e-7",
            "extra": "mean: 10.382561614134033 usec\nrounds: 47059"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102654.85411589965,
            "unit": "iter/sec",
            "range": "stddev: 0.000002916423822434668",
            "extra": "mean: 9.741380557328322 usec\nrounds: 48810"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 214491.08893107346,
            "unit": "iter/sec",
            "range": "stddev: 9.976812252573663e-7",
            "extra": "mean: 4.662198345784654 usec\nrounds: 24664"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1226576.504233429,
            "unit": "iter/sec",
            "range": "stddev: 3.361239426130635e-7",
            "extra": "mean: 815.2773158042579 nsec\nrounds: 39327"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 303.2220037950592,
            "unit": "iter/sec",
            "range": "stddev: 0.00040568565266018255",
            "extra": "mean: 3.2979136984922675 msec\nrounds: 199"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 193.9468573704701,
            "unit": "iter/sec",
            "range": "stddev: 0.0007418477080748969",
            "extra": "mean: 5.156051578035302 msec\nrounds: 173"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 273.1236593611393,
            "unit": "iter/sec",
            "range": "stddev: 0.0004377332209876118",
            "extra": "mean: 3.6613452028985316 msec\nrounds: 138"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 234.5086184955797,
            "unit": "iter/sec",
            "range": "stddev: 0.0005785289073940856",
            "extra": "mean: 4.264235602150585 msec\nrounds: 186"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 190.6473504743539,
            "unit": "iter/sec",
            "range": "stddev: 0.0002924395552803684",
            "extra": "mean: 5.245286637930597 msec\nrounds: 174"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "8ee535cc7c838eaefc0aa5aaedacfd2fd3a2f108",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-29T03:28:08Z",
          "url": "https://github.com/stormsia/maily/commit/8ee535cc7c838eaefc0aa5aaedacfd2fd3a2f108"
        },
        "date": 1798535805982,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 63467.19218312438,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024983405793349856",
            "extra": "mean: 15.756172056811032 usec\nrounds: 773"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 60764.19226643452,
            "unit": "iter/sec",
            "range": "stddev: 0.000002350893921528774",
            "extra": "mean: 16.457060691521594 usec\nrounds: 16658"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74752.07777874956,
            "unit": "iter/sec",
            "range": "stddev: 0.000002168338208329877",
            "extra": "mean: 13.377554573931576 usec\nrounds: 31920"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 50055.88032567482,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026907497730167543",
            "extra": "mean: 19.977672822728817 usec\nrounds: 32759"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 458791.46071911394,
            "unit": "iter/sec",
            "range": "stddev: 5.178592345277277e-7",
            "extra": "mean: 2.179639521695959 usec\nrounds: 33450"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4854.424562694378,
            "unit": "iter/sec",
            "range": "stddev: 0.000009326982606724192",
            "extra": "mean: 205.99763928455496 usec\nrounds: 3019"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97715.59701905443,
            "unit": "iter/sec",
            "range": "stddev: 0.000001022325064338681",
            "extra": "mean: 10.233780793510386 usec\nrounds: 50181"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 101630.02209233618,
            "unit": "iter/sec",
            "range": "stddev: 0.0000016057850130781577",
            "extra": "mean: 9.8396121481844 usec\nrounds: 51267"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 215709.424366949,
            "unit": "iter/sec",
            "range": "stddev: 8.934800189774732e-7",
            "extra": "mean: 4.6358660635006546 usec\nrounds: 24646"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1252715.4786711722,
            "unit": "iter/sec",
            "range": "stddev: 3.901325599155901e-7",
            "extra": "mean: 798.2658608647176 nsec\nrounds: 38885"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 293.15356920635764,
            "unit": "iter/sec",
            "range": "stddev: 0.00045322759035483804",
            "extra": "mean: 3.411181391061545 msec\nrounds: 179"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 195.570081340614,
            "unit": "iter/sec",
            "range": "stddev: 0.0006627165855506535",
            "extra": "mean: 5.113256553073438 msec\nrounds: 179"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 283.19002502119935,
            "unit": "iter/sec",
            "range": "stddev: 0.0006094334897713201",
            "extra": "mean: 3.531197823529063 msec\nrounds: 153"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 238.0286721559653,
            "unit": "iter/sec",
            "range": "stddev: 0.0006654958869815262",
            "extra": "mean: 4.2011745515463055 msec\nrounds: 194"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 196.52124887892487,
            "unit": "iter/sec",
            "range": "stddev: 0.00011014686886023528",
            "extra": "mean: 5.088508269230936 msec\nrounds: 182"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "b2d941572d124d958cddaa885d867ae615c45bbf",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-30T08:58:03Z",
          "url": "https://github.com/stormsia/maily/commit/b2d941572d124d958cddaa885d867ae615c45bbf"
        },
        "date": 1798621619823,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 62234.51537879055,
            "unit": "iter/sec",
            "range": "stddev: 0.0000030988013075948506",
            "extra": "mean: 16.068253989181038 usec\nrounds: 752"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 60120.88972428397,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027327370420233697",
            "extra": "mean: 16.63315371056595 usec\nrounds: 15321"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74107.46116792293,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021018664406837156",
            "extra": "mean: 13.493917943485634 usec\nrounds: 27347"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 49338.955754101786,
            "unit": "iter/sec",
            "range": "stddev: 0.000002682126788417896",
            "extra": "mean: 20.267960371594718 usec\nrounds: 31972"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 448214.7700109765,
            "unit": "iter/sec",
            "range": "stddev: 4.869106479925169e-7",
            "extra": "mean: 2.2310732865307195 usec\nrounds: 34754"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4741.936628142597,
            "unit": "iter/sec",
            "range": "stddev: 0.000006971180616582648",
            "extra": "mean: 210.88430285321994 usec\nrounds: 2909"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 95657.49263112097,
            "unit": "iter/sec",
            "range": "stddev: 0.000001014521809184536",
            "extra": "mean: 10.453964164169014 usec\nrounds: 49364"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102356.77645626184,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013666643322062173",
            "extra": "mean: 9.769748859053909 usec\nrounds: 52588"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 190507.89898382017,
            "unit": "iter/sec",
            "range": "stddev: 0.000004895310117767292",
            "extra": "mean: 5.249126179723026 usec\nrounds: 25218"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1211267.8066819552,
            "unit": "iter/sec",
            "range": "stddev: 8.040655049767968e-7",
            "extra": "mean: 825.5812583175273 nsec\nrounds: 39036"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 294.9553573934863,
            "unit": "iter/sec",
            "range": "stddev: 0.0004214583163407263",
            "extra": "mean: 3.3903435721153774 msec\nrounds: 208"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 193.8872418854786,
            "unit": "iter/sec",
            "range": "stddev: 0.0007092780136836597",
            "extra": "mean: 5.1576369351350095 msec\nrounds: 185"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 274.5619370338485,
            "unit": "iter/sec",
            "range": "stddev: 0.0003804984726249071",
            "extra": "mean: 3.6421654465408224 msec\nrounds: 159"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 220.19516198289685,
            "unit": "iter/sec",
            "range": "stddev: 0.0008665761016746837",
            "extra": "mean: 4.541425846938784 msec\nrounds: 196"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 176.46251762501075,
            "unit": "iter/sec",
            "range": "stddev: 0.0014095782541621391",
            "extra": "mean: 5.666925834782865 msec\nrounds: 115"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "6560bff35a8df1566a05bbc4a7e8af261455b94f",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2026-12-31T03:23:55Z",
          "url": "https://github.com/stormsia/maily/commit/6560bff35a8df1566a05bbc4a7e8af261455b94f"
        },
        "date": 1798707906837,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 59489.85572931483,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032516670770053613",
            "extra": "mean: 16.809588588516778 usec\nrounds: 666"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 57776.09860600661,
            "unit": "iter/sec",
            "range": "stddev: 0.000002902385698873021",
            "extra": "mean: 17.308195328648175 usec\nrounds: 13101"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 74371.18815686846,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021688675504425543",
            "extra": "mean: 13.446067284695468 usec\nrounds: 24597"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 48827.989391820316,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036144716288632984",
            "extra": "mean: 20.480056878351014 usec\nrounds: 30029"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 457299.70254050643,
            "unit": "iter/sec",
            "range": "stddev: 5.147832452066212e-7",
            "extra": "mean: 2.186749727683067 usec\nrounds: 32137"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 4771.721973353871,
            "unit": "iter/sec",
            "range": "stddev: 0.000008425545677659511",
            "extra": "mean: 209.56795169210918 usec\nrounds: 3250"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 97229.14900265024,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011405368487484184",
            "extra": "mean: 10.28498151282536 usec\nrounds: 48953"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 102241.05720373095,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010994610444073256",
            "extra": "mean: 9.780806530661621 usec\nrounds: 45723"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 209967.16864340653,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010003453861050559",
            "extra": "mean: 4.762649353520262 usec\nrounds: 22738"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1213017.991000438,
            "unit": "iter/sec",
            "range": "stddev: 4.7198402367695583e-7",
            "extra": "mean: 824.3900811192824 nsec\nrounds: 18591"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 283.37213210409794,
            "unit": "iter/sec",
            "range": "stddev: 0.0005351160162068997",
            "extra": "mean: 3.5289285243922492 msec\nrounds: 164"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 186.47656375535277,
            "unit": "iter/sec",
            "range": "stddev: 0.0006949827794717121",
            "extra": "mean: 5.362604178570913 msec\nrounds: 168"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 262.6301771690725,
            "unit": "iter/sec",
            "range": "stddev: 0.0005140682744379906",
            "extra": "mean: 3.807635553458251 msec\nrounds: 159"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 215.58889621161507,
            "unit": "iter/sec",
            "range": "stddev: 0.0005648061370151059",
            "extra": "mean: 4.638457812866357 msec\nrounds: 171"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 186.50700592685973,
            "unit": "iter/sec",
            "range": "stddev: 0.0005187404044738828",
            "extra": "mean: 5.361728879997989 msec\nrounds: 175"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "48bc306e420258b630388bcb886587ffa91476a5",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2027-01-01T09:14:52Z",
          "url": "https://github.com/stormsia/maily/commit/48bc306e420258b630388bcb886587ffa91476a5"
        },
        "date": 1798795785659,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 103969.17101604053,
            "unit": "iter/sec",
            "range": "stddev: 0.000002118790627339534",
            "extra": "mean: 9.618235773426706 usec\nrounds: 861"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 102925.98108299475,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014870004116048807",
            "extra": "mean: 9.715719874398344 usec\nrounds: 21958"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 116538.47581243131,
            "unit": "iter/sec",
            "range": "stddev: 0.0000014919417394931838",
            "extra": "mean: 8.58085703480025 usec\nrounds: 27629"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 77841.41526223755,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018453731000898875",
            "extra": "mean: 12.846631791458709 usec\nrounds: 37582"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 728268.9653030663,
            "unit": "iter/sec",
            "range": "stddev: 3.790580545035541e-7",
            "extra": "mean: 1.373119064031314 usec\nrounds: 32159"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 7471.318449412818,
            "unit": "iter/sec",
            "range": "stddev: 0.000004215939957022986",
            "extra": "mean: 133.845184992562 usec\nrounds: 4411"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 120407.63832033456,
            "unit": "iter/sec",
            "range": "stddev: 9.223724464100103e-7",
            "extra": "mean: 8.305120953702147 usec\nrounds: 46993"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 152746.6955178385,
            "unit": "iter/sec",
            "range": "stddev: 8.496657669321481e-7",
            "extra": "mean: 6.546786472923829 usec\nrounds: 53787"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 332298.97622351575,
            "unit": "iter/sec",
            "range": "stddev: 5.896377942331656e-7",
            "extra": "mean: 3.0093381910613095 usec\nrounds: 22434"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 2064300.6341042498,
            "unit": "iter/sec",
            "range": "stddev: 3.0515058131611237e-7",
            "extra": "mean: 484.42556451276016 nsec\nrounds: 29885"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 490.23026968594996,
            "unit": "iter/sec",
            "range": "stddev: 0.00036548610040324376",
            "extra": "mean: 2.0398577195990315 msec\nrounds: 296"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 315.17185320991774,
            "unit": "iter/sec",
            "range": "stddev: 0.0003738556913330158",
            "extra": "mean: 3.172872164234659 msec\nrounds: 274"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 426.2272125593698,
            "unit": "iter/sec",
            "range": "stddev: 0.00031562894410702095",
            "extra": "mean: 2.346166482415077 msec\nrounds: 199"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 362.7299974540541,
            "unit": "iter/sec",
            "range": "stddev: 0.0004047297370022058",
            "extra": "mean: 2.7568715215693373 msec\nrounds: 255"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 272.0080943391154,
            "unit": "iter/sec",
            "range": "stddev: 0.00009282365198978985",
            "extra": "mean: 3.6763611848744806 msec\nrounds: 238"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "cee58ed7ed77ca582b2ceb47817e82d28038b23e",
          "message": "chore(health): update live provider operational status [skip ci]",
          "timestamp": "2027-01-02T04:41:27Z",
          "url": "https://github.com/stormsia/maily/commit/cee58ed7ed77ca582b2ceb47817e82d28038b23e"
        },
        "date": 1798880054257,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_encrypt_1kb",
            "value": 95190.387526154,
            "unit": "iter/sec",
            "range": "stddev: 0.0000028106870559896574",
            "extra": "mean: 10.50526241134637 usec\nrounds: 705"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_crypto_decrypt_1kb",
            "value": 94644.24139368029,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022477140101367415",
            "extra": "mean: 10.565883198750784 usec\nrounds: 16344"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_string",
            "value": 106711.0506780706,
            "unit": "iter/sec",
            "range": "stddev: 0.000002081819747092046",
            "extra": "mean: 9.371100684003503 usec\nrounds: 24850"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_random_password",
            "value": 71350.94793891755,
            "unit": "iter/sec",
            "range": "stddev: 0.000002579883096898042",
            "extra": "mean: 14.015230755673835 usec\nrounds: 28359"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_message_detail_parse",
            "value": 673904.4212410325,
            "unit": "iter/sec",
            "range": "stddev: 5.955506784650378e-7",
            "extra": "mean: 1.4838899530566134 usec\nrounds: 27461"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_pydantic_batch_messages_serialize",
            "value": 6864.308906039224,
            "unit": "iter/sec",
            "range": "stddev: 0.000008789438512601282",
            "extra": "mean: 145.68108948596404 usec\nrounds: 3833"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_verification_code",
            "value": 110415.33512127557,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015364816417560396",
            "extra": "mean: 9.056712991013812 usec\nrounds: 47556"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_extract_confirmation_url",
            "value": 140825.30200246634,
            "unit": "iter/sec",
            "range": "stddev: 0.000001416083936376135",
            "extra": "mean: 7.1009966659435 usec\nrounds: 49789"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_parse_scope",
            "value": 307913.3055094122,
            "unit": "iter/sec",
            "range": "stddev: 9.905625803973267e-7",
            "extra": "mean: 3.2476673859403338 usec\nrounds: 20853"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_authz_secret_sha256",
            "value": 1871334.823444341,
            "unit": "iter/sec",
            "range": "stddev: 4.712767795021958e-7",
            "extra": "mean: 534.3779143485505 nsec\nrounds: 22947"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_health_endpoint",
            "value": 350.650895208634,
            "unit": "iter/sec",
            "range": "stddev: 0.00043118596417215086",
            "extra": "mean: 2.8518392899154286 msec\nrounds: 238"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_domain_cache_settings",
            "value": 241.77521425762683,
            "unit": "iter/sec",
            "range": "stddev: 0.00036203249661241724",
            "extra": "mean: 4.13607326570058 msec\nrounds: 207"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_mailboxes_list",
            "value": 331.29057228887626,
            "unit": "iter/sec",
            "range": "stddev: 0.00035844352122468576",
            "extra": "mean: 3.0184982116787418 msec\nrounds: 137"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_admin_keys_list",
            "value": 286.8200403473003,
            "unit": "iter/sec",
            "range": "stddev: 0.0004362359143645334",
            "extra": "mean: 3.486506726619016 msec\nrounds: 139"
          },
          {
            "name": "tests/test_benchmarks.py::test_benchmark_client_init",
            "value": 248.18842790016782,
            "unit": "iter/sec",
            "range": "stddev: 0.00020843006603806475",
            "extra": "mean: 4.0291967214613384 msec\nrounds: 219"
          }
        ]
      }
    ]
  }
}