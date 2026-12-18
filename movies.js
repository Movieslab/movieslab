// ==========================================================================
//  movies.js — one object per movie. movie.html reads this file.
//  Open a movie with:  movie.html?id=oppenheimer
//
//  TO ADD A NEW MOVIE: copy the whole "oppenheimer: { ... }" block below,
//  paste it after it (put a comma between blocks), change the key and details.
// ==========================================================================

// ==========================================================================
//  ACTORS USED IN THE MOVIES BELOW - each photo is saved ONCE, in a variable
//  named after the actor, and the movie casts use the variable name:
//      { name: "Brad Pitt", role: "Sonny Hayes", img: bradpitt }
// ==========================================================================

// Oppenheimer
const cillianmurphy             = "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSXPH44ejMI1pPD11v5UIysH4mYVqKPiDEEK2N5ZdnaTbyyC_52umo7oB0HLZ0JmOGIij_11Tr8A7OEC_CawgV-auVhIO5rQGd7pO9w55AKX9PhIxjXJR4gPGgB8NmlapfseSeF-s7vYx85&s=19";
const robertdowneyjr            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeLgJOCzeHcfPDC2JUaUv0FE-Mg8xOKv05B4aY_dWrGQ&s";
const florencepugh              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgih2KoYDlN_Yr2TyiZ9ougVt60x9EQYsh_jHLvaRB5VmUks9JoUtHE3PiFGhdA6Ef3sDWgxprVGWq1qsB0-JPZ2iMSose0menY0kQThh4mQ&s=10";
const mattdamon                 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYelUaIo8iB4c2n3lK23qDo5qw2TC1SQ1Hz0eFvvg6JEb7VdMGxTqlo-YHTg8d435cZl8lMG5mYv6ROtK4hxGFOeXu5i4Ygv-Ch3uyyUW8&s=10";
const emilyblunt                = "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTpK8RV1Uo7xMfSaXFu8SklKjMDAssMxP-tyFevw-nMAO-ywJjAPUVshFhdWMjLaciGSZIHp_lvwxn-EntJP4HEfKJlGyzp3z0f0QyLYOSxXPONBDhDlBmuo7WVPdp0VeV7eqlgp2EJLLmu&s=19";
const kennethbranagh            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlh0PXq3Vb-Mjqv78vtxVzzhx0idMf0ohOelPgpX-dRIMiH_JkoYcaDQ9t1NmcnbpGGcOC1uLeSdWiiOc4JEIf-kaOOlm-NL2aJifk-LNQ&s=10";
const bennysafdie               = "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTZBtdAg0MN6TO7oCn3XzA8CN68Zd9pCZFdB6S5Eqf1ogRRKrpBDK087HG5tod7Bv6Znzdkd3wBinJR0kUZFbqDNLFvYkaMbT4AdlxuW24VGQ7kFIdwhUOdwejV5EZp2_co6RLx5z01dBs&s=19";

// Wonder Woman
const galgadot                  = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThSz11o0xzEdNlLrCBVcaHFM2WcC5NnzmURCFztOxiTMDid66xY7L5vxXN-KXlmOlkHY-6gpwfO7D_k0sYiIHNIEBa3XjQZnu2-nXE4_zZ&s=10";
const chrispine                 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB3ZWebXr4cNPYHESGSn0kRkgg3W9x4PyJfmwHtNIkdg&s=10";
const connieneilsen             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMvJ1KoSdbEvmsWKLugy9o-K4bugss3R4HHtQ_NLi5LOVI4j6RwpZfnGnUnxaWmpI0KGfLML_TQlormANlgBgNG13sl4OH4Pjc4vo_3h7U&s=10";
const robinwright               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJH9XfZ2a4FrNGUXqUKjl7lv9BLU3HOHc_BuORS642A8gdLrfaK88gTRAM3Q-LlfwnvwNbeLJ83RRSON4TuLfU7IJlbi5T1rGunrQtGMBY&s=10";
const elenaanaya                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrhe2Wt6HrV-RlFKqcOZu3qfgxXuVzU7BPbXYfOfJfs03rwfvjT38h0IS2bz-NiVLCilNwPS7ZjtR32uWDB-jW99P4QaAW--VJ4b5lGIIdkQ&s=10";
const dannyhuston               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL1aUUdjzxPpTyB8wII7tRaSKu3PH9uicolLDWnjS3qOCG1PH6n218Eoo9xD5-2L6v1SmScJCzn_0adnsYOXFQrrPkWsaGRbCFYkQC-Dimww&s=10";

// Aladdin
const menamassoud               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReFQCNqQtoRsuQe_OKteDdmXQrmDKFsOdpur0ycMMPPFu-vROAt3slLqmpEVxd6VI1sig6njQ0gdTdH1XfRxqpg-0U2tBiel8j7mDV4KY&s=10";
const naomiscott                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-YIp1pTu4ZIk-emH87ksaifNQaspxjaXFQtJAZ6NM0wo4QJkCqO3uHuNkr92yBEwQiBycWzoIO25iY0aXKsvaLPR8JAbWEgj6g_sWxBB46w&s=10";
const willsmith                 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2M9nvplP7pvsoW_b0qP5grs_6ZaCthmP7268mnuHiaDOfr9jimPY-9MnUt8egZgXsizSNeSQwJWQcmqw3Gn2R-u4vNhgVNY8qvnCbJYpXcg&s=10";
const marwankenzari             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPEqkcomuxfa3Uf5xWHv0Ei0j-sQGRqrnEFMrYokEHamwb8EjHvw5_Tw1ArtufpB28C-SFZ8eU6Syo_Z-84kXgTITF_MxECOTjvNa2HmL0&s=10";
const navidnegahban             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd_h2vRqnb5LOdqddotbDnmqzkzCSTIg5AAGTCFo_TyUqwh_Zw2ZP0WwYQdewDJrU0bBfaI4q6DxzsmqcBwck5bmpZDizv5MA_aqFH9zzsWA&s=10";
const nasimpedrad               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBvRdsb-1461lnmy8OpRTO4YxdsCnePjfQ8lB5g_KFrzYx5HlirH31MK_5YYEjKreEOPzO2RE5XseIKNm_LT33378wShG0Qz_Bh4EBkQX_6A&s=10";
const billymagnussen            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJNZjsUKA41PanntKpunnDoAa8fBBDxT4ipJNJOJ4B2CVI7Vu2LBH8i6HIyNiTkdUGi18elrYKTulItUhHDghZ07GC1uVE14vLGUtgDci7vQ&s=10";

// Cars 3
const owenwilson                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxGg69Bu0Ed93_LIiJ2lKc6I1Rjd0AsTtm9iXnVOQ5ZsEqNZVdHjJNo7OBMXSeCC3RyVb_olNTK6z9qiwIsEWGpF-Pd5fqo7gpv3iyJw-zVA&s=10";
const larrythecableguy          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgr_s2cwmk68HjeDrfPE-pLWgw9UW4ySu0glNvjWcVdqVTftL2CmoxkPUQe5QUSaCWSspxzBGzkrtjIe8S-TskscpH_vJgrxEdSjzLCA9X&s=10";

// Cars
const paulnewman                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvqr08m8mO7ObnUqepqQOtdQo8SckqIFakXAQMjr2wHfxl2y5uXcg8Z1IsnYvALZvAl_EPJ3vLH9jXKsvPx7OoOVrZfLkdWZEgjALlLEuI&s=10";
const bonniehunt                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDCbxFTxjAW9ovqIXZhz9j66QCRPnwIw6yEMZizjQq1w3GA2oVvyi3z0bPWFFc0D3nB9jVJLnIorEXm6RnwCUxlTBLJXtepVqKW4mR4eJF&s=10";
const tonyshalhoub              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxV39PtBUdsxeoSBI51M7R6hyz2g0l1ym4tWRQqU-FUVccDSTQg6qiNNrgvh2FFkqVpliQWoLQPsG_M_Ykyx16nstljuI5SsgLYuYE6Dj7cg&s=10";
const cheechmarin               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWP9GwXC3EwXBTQy6M3C3c3AdvwW1PtGuoSYJFiXXlp8shxD20IdsHW9AI2tRC_52Us3kpkZxZdWKYagsEsfK7ZI68zKugJhCTwNC8b0SXbw&s=10";
const michaelkeaton             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3ywcu0qj3mUbGg8CKeiSR5E6cLq6mmaj1FfVMX-w0HNPkhbe3hm5VjQNcQQD8wgeBUVP_j7JUurvzDHM1u6Gq-uNY3amubNYVouA_O6Y5NQ&s=10";
const georgecarlin              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRzQlLyMKU9Y5m2ZmKDvnLaqQSpfxt0jGWcQHydfBsig&s";

// F1
const bradpitt                  = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-a8zxjEUs96kknpM5oj5pWx2hgDRHdGlbUc-0c485Xg&s";
const damsonidris               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYL-EsZmNg9NQeOw1ZJK0XV6yGJLQQOa-DxXyhaOXNOcO_hhVe0FSNIWxfm4vGs_VWauQDGVc3n1Yyql5SONofl6ScsowAolXrxrDRVaFZ&s=10";
const javierbardem              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJb85TUNJyVVYvGlY0YRd3f9fWW_ssRuxINs6v3f_wYQ&s=10";
const kerrycondon               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT58VmmA-iPVdnigtnveSkaGFwM-wC4CL-ErpDT0UQK3V7KqJp7uEaJhr2N6yLLAz6vwJyfkFiVtxQ_-D3xiG2hG8f_6sVM565yPi3Y6lWIGw&s=10";
const tobiasmenzies             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlkHYKHJw-01vJrrai142GYmU44lN8rbp1kTa6txPEOBVzGC7TdbuaYodrH-PRhexVx7Hsj7Dd3p7ACa9Yx1_uZ8KlUUtUh2CJf-atIfK_Fw&s=10";
const kimbodnia                 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNEjNCHjmAfovhU94bKjp8ymj8W_JaxZ9SpsH8tYfyxA&s=10";

// The Fall Guy
const emilyblunt2               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRodv0ZEtXTP15vGk1Cmpz7qBLaii8LMGdoLAIw5iIkQ&s=10";
const aarontaylorjohnson        = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0fYz1ORQ8enh-yM9HJAGHynFFk6aQXgHDpnbuRu4gCGar49eb6WQdyrb0RE3_XKGMuUcpD5y_3PxltNiDdyjsXNBhG3bUUE4TuLO6rrL-0Q&s=10";
const hannahwaddingham          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSvxq1HtwHHgVQTXSSBM4-3DXAziTu_7JLTLL3hP0nCeaWUgW2frhk_jTTmMGIYueVN-ANHQG4KXjoWiMepc51R0LWU8Sbzp5mP6KWAJeO8A&s=10";
const winstonduke               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZKz3QbLiG948pJa4W2n7ovlOr518laNTsti3xLlue3HtwXOd8uH25PoAoVi_a192OLYIclufc46uubRLyJLYRf55dpylU1qjR72mXoa7Z-Q&s=10";
const teresapalmer              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu1iPeXRKv6d6VwkLbIuYDyDzPL_hEvk43U6KIeGCsIXytb3XoYFXiPjHcELXbsJj_90nl48nC0KLHL0nNo7KCTx3pMymWjgKqL0jWF9Ia&s=10";
const stephaniehsu              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrtbZMxfxC0dMQK1XpM7AFmeLMhoUQi-3NwU6sQjwfyZMuHmr-uCHk3zD1dJ0r2D1Oknb09071guYZuAohpdeZxsI6AWZbjYxNPhoRjI3S&s=10";

// Damsel
const milliebobbybrown          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYI6mkohJwBlQ1EughjfiAwHhCvkEp9ZobaWGb9yZ_P3WTdwoq1AFO1_1HXnLjgjLc5wFyAXr9ruMUmAcychjOYtsc-lEsnR1YPHSUSzMpwQ&s=10";
const raywinstone               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp6NT1eUqoLKrV5hW_1j1aXfu-aNWopCCrmGYXp2ArNsfSr4QCBPZzdNjVkQkR5CUunTzGzWe1izt5KmATySvjJAR5HD2X1xy--CFqXcSJ&s=10";
const angelabassett             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuU1lgqIg3yvE3spQAryFBHzHphghZa34XlYShlVQaB_-M2twqOyWmi-XFa8FQjztFO5whQgIwWqTIL6lLaDtEkRvjvj3sHdJ2pPPJ9CC5zg&s=10";
const nickrobinson              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm_cCrxG4G-xzcPG3J1KAgWIV1qllnaBWiQJtMFmfWvXAuoIBTpPSeaY02gqFd-Jhq5rYllNy8kBI-fNTMU1uiKih6slT4qrJpc-gx8xM5_Q&s=10";
const brookecarter              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTif2cOAsMtoiXBb-wrK_hcqlZ2yBovs1EHUp4-H-mlA2d3pB6qwwMgjW3Gg977DntTCdCxcyYlDliAYk2GhCkdTTkUzjYZsM2PSjspllVysw&s=10";
const shohrehaghdashloo         = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZVhZ0B0wcfqqSBJVBKyAgFFnrE_zguzQhvHzNaqJACdp8stRoGEHZjItKojWTc2H7ax0Y3bAue3IALCFouPFh3FLyXr2GxqA5OMlotVED&s=10";

// Interstellar
const matthewmcconaughey        = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoTRRWHwPjxdwo4rJ6-7lx78mocgOwo9lxlnG1ybqeCUYu_mLxjiwuysZZfYERoueXWZISsgWlmZykecSRCjho_fCvEnkZ6hXTRP140OLx&s=10";
const annehathaway              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7eh2iC_7REsAHLGfZpukNhBiqcJ2B9t-wrg7FRIM5o2bXtjtGv0onxSd75qmeOIl-Gf1q_x_QBIPnEkyOZEYavBnEGiG2cjZgeIm24A&s=10";
const jessicachastain           = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL_btlBQlbAbi0eyXat6dtikIp2Z5v7_h5Pkz81-OmSlucWhjqfLoHuryyOim9yiRoge-GWJUDCNMfMh4JSsBtwZ_Aut0vXIfjCKUDsyKfhw&s=10";
const michaelcaine              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj2tOCeAIMaHBz3rilOHEWHq1Ou-C8enXuuZTSDyx03Q&s=10";
const caseyaffleck              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy0j7nXs_R929zbciXOIhF73dleltLbzFZIld5K9AJrI_4jDEaXY7XIskXslRsQFEpqpHh0Rhib1IZZttbbd2RBd8hDn-kRzd63ceO2drC&s=10";
const mackenziefoy              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLKe0W-VoIwvahvrwjV3bJWIB_UXhC2SRl13RkTcv2cRWLcVvvdDQFEvK-1J52PTd6YP00WN7CwrPSTG6TObTLSjuf8O4Usin4TNQvr79c&s=10";
const mattdamon2                = "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTZAlFJM70nVGSs_vNC9kOLBTOJqcew8czUUI3uoBMrw65ALyiz6J98KC4L6PD_J2imKGzb3FterF75kqySF3Dtr2ROfr6ZxfUTMURllTTpEnRjJQ1M52NnNPaYvm3L0L34-Fw-tai9kzg&s=19";

// Deadpool
const ryanreynolds              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlJIXVPHGGYwmZrqIJqTdpYDjGGA8KMZb2WR6jied9bpv3ll7fCpAmyb33BL_CRBUgICpW6JbhD0Me2y0DoVAkb2dp4xpuXJBPO8qP2AYW&s=10";
const morenabaccarin            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpzJrsvCHhoq48zqknRBxssjjxi4LSCn1u5vHxkPvlTwlXkvhRpKLvBGCK4t34ZD6J2OCRwq9Ny4P8a7Z69NsOVod5_HUlURQjOGp0syLitA&s=10";
const tjmiller                  = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuOgUK0olTxltjMKrmUjsD8a0ZxYhaRaj9QgttoR-qpA&s=10";
const edskrein                  = "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRHYMxXKZQ3nLNYjXXZVpV8cS0ydgSFn3YMQnyOtTip15YzieRlMbWZMfALYwdx8sGOMC9vHZFYc_wKw-Z7EOy2YLEqDV6vyT5ofOqga9VWTsn-1fHSTr0a4Nkmnucmd9BhC3nXeXEJJ20&s=19";
const ginacarano                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO-Dp8zbeCGbG-2vSrdkL6LH_AMsvi7bC4IiWJHhi1aSN7GbnLh03fJnXsNQVTJQi1xan81g0VVYybR-hce8AoEuVuPvUwotWwlZ_Y-4EG&s=10";
const briannahildebrand         = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu73Fw_STEU1f1REvOA77pICQzEZhO_XBxAkxxAFsvPAZte1OgeGHkTLd-yRRjQluH1720ytUarkm-qsXTPtD8fCf0Xs3Zd7rLVLqP-vxtug&s=10";
const stefankapicic             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGAfrASTQ-atjOCBBxM8IBA7SiwomKRdoozxdACdiCvw&s=10";

// Deadpool 2
const joshbrolin                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2CpJ4uaToE9Bt19EaQ3cNymzKIIX-merrd-QKRrbQFR8a6N3BfwMAMPvVc7Mxw2__jgFHuilPyK0inAdpQXLvDQQWGt6kjN5HwCDAgOFn&s=10";
const zaziebeetz                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW_4rTxwPucDjD3Mjmiddj52coam6JIoCqvA_3WyKGrQ&s=10";
const robdelaney                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEjZxg26B9ljjSrYs6dqq2DnZrp10QW4yXDWsnytgIlMNnVEQPFN59MFcI5ET0E3Jwi0yg4MoEyRi7lgKlSA1bXpYZXtKl00Zbepf53iT0cA&s=10";
const juliandennison            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9_SnSRSZhBLsaOS7xGtdQGVcO5pZx9gsE7yHILU3mDEaiKMwVY7sEuTz4FKkYBa6hbCUcHAZJADP6_0hac2LufdYcNtesplDb2Clmb3eCSA&s=10";

// Deadpool & Wolverine
const hughjackman               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiiLigv7Wg4SfBQFiSRsgLrdPx0JEyHG-_6IaG-HUCoSDzk_6rrbXKIL5TDHhhXwnisqV7qWHYToVgfOPsuxLobRvSGL7SrChGoIONXTXdjw&s=10";
const emmacorrin                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgItf_iLNlygn6d-tLxXahT9LWwHFukcUN985diP5_YtM7eNyPgCbZ9AymR58_uy_fETk2BwtfrL-Wefm49iDO_hOlbojxrUE4zlvg4i8C&s=10";
const matthewmacfadyen          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPHcH81gAB0d2dVStLtaQTsR5QSaqZWwD1-IoUt2sL1_QLCSLlXfjcyVea2nUSz62cZlqUUHPSflvnSqdWMTSeve4v8JVHuDewr6JPKHrHqQ&s=10";
const leslieuggams              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFCnAz5nOkaysYPZrc2BbRUFErlYUu_ev3vZBUlg2mpk8Fvd75S9PSZKJuAk_uyvT2ra0bIRiafH2tjTlozuLQ8eArDieSb7kZdkjxB4tyvg&s=10";
const dafnekeen                 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu1iDEVmc97AoR1J-SRUUyQjhB-eBMCF3PJeESI0DCQ5qAKPKi_UYDQisEOLpkl8dKrlEuYXSPrH899XH97A0idubxov1AHPinSr-UjWAIWA&s=10";
const channingtatum             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv5ciWxCA_XO7kkxi6b08gK5qX4pVkBAjVnAFHMb_HFqkWonB4S62LISZ4xyVpt4dt6CzGOw_bTenIo49DTRvnSMM1pszjL5Qh7hbqyVWV&s=10";
const chrisevans                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx1S6m6rCrnI6oISns4ro_YJes4Pp4bNWu5-cPse1xAlpqOZlM89hWvzXMfAyYO7cTGK5bJR4fJGB8uKPaNnq-ZwNfuuB5lmGftut55Ifm&s=10";

// Ford vs Ferrari
const mattdamon3                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9KG64YyhX0zRvUseQIscC7D9-qoiQtFykSjDbpjll8g&s=10";
const christianbale             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwYRyraxhq8VPu8g06g8BBj5IUd84enC9w-B6rdcr7KA&s=10";
const jonbernthal               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrg-3rFBb5sf7CRzcIOgc6I9IiRTsMmvG4L4kIjR7P0kb6FqlsWG1rbWvJcd8lOM9131usw5OxcRd8kFZFrnbQ-he90jjTYA5bacL5fVa8&s=10";
const caitrionabalfe            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTigsRMGa-l2I4LiaFOlEB_6VEigsh9SLy2ijsPBjjJ5AJeNupenjVzqigTRt31oHdUO-VX_dqsazfy30GrIQ_DBwkj7fiCutSaNtUZXBd9GA&s=10";
const joshlucas                 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_4gXzN4-WPQzk0ATKtCMXjQUt6vYXzZ5YrWhJ1gTP8I1R8q8aLtymlFoamIoqtbOTvFCVXADFPfHwg_A7AhZwGa4z_e44CAad9Q-zrckR&s=10";
const noahjupe                  = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM2sl2TI4ukDt1sahMsfXC8CUVuLKTdnCuWKLw3R_dxw&s=10";
const tracyletts                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZLT4SZWThq9lqgPD2I7275ovgGvWSykAX4Kr7CF0Z8GMbxNeSfmQgwXHdX6g6govjUfaTXZPlHTVJFNNptOzw2dNO-hS0vWtP5dXHQQou&s=10";
const remogirone                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvIqVIwJ5xVZlQm8qLVyKcPLDKTRq58CgumJMgfg_IMznYJv5hHLv5cKj_Ddy89KHc67YoLC_mOluJRERJH0tKchw8IEkOah8HLw-Ref3u8A&s=10";

// Shazam!
const zacharylevi               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbvEdkNOfmrX-aio7AggN4GAhVXTLohJE79oHr3OoOsnGjhVuS0UgzSdWx4jUKRr_kysWXLEhsZ7B-MaVw-C6b0tPgyn1fdswYT6dP7Tgcjw&s=10";
const asherangel                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK3NejLNnNPCUPFQvDYsch1g25ME2bwcNYOvtA3Xjyn_FhHvPPLhpn8JxuTQPQwhshurdahX0xokJZVacv8_TFD-IPq2xSRTBoE-cZ7Gly&s=10";
const markstrong                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGzKEPxB4tTp-ikS8sAAfUc5EFT3f-OX1tCVCd_bdZ7EKbSbSmJyrmVdWO50T-cKsjBZV1OxoItZx2xu6JoGB6loyw5rpDqW5bazAB3S6T4Q&s=10";
const jackdylangrazer           = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS06uqtN44CVBbOcbOznBrm-1vWveILX21ms_5tXK8u-aKa-v4pm861Yu85eaqIvWePU8XJubaeksVQ168vS596wf1nezX0QLODgcwnENSv&s=10";
const djimonhounsou             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYh_kkUbk_BRz5TpT69J2HYsboHJ-NwQa91XRKBMwu3deO4RS-g8rmmbjjajyl_bfhGCz6i1na2tNl-AWhWC21DTmRw8H2LeEftkrlqjyygw&s=10";
const gracefulton               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDGZOPhFgwRfmJvcXXdTl8bj9YGHSECZTW2ryBmEcDp9OGWJEuUqS5Kh4K8gJuFMyn49x7wcUC25IU0ErvACT_xaml41LtVjdvsos4VoJTCg&s=10";
const faitheherman              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe_rXgJKMwTrlEv8iEQslb_-q3baX_B0Pq_m-GacD7E17-33gCGlXUZtxZ5ZrNzkr7G3s4CraJnG7ls6ZvQEL7XbpSOi0FpWKFRSh4yz-5&s=10";
const ianchen                   = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQivrQLil8xNoBoCEeNLhZiKS-7m5ajRLvOhNEJ0LCckW_-9J0ty2fETxh7ZDqY58q-wcK9Q3lOjbBqSWLq7o7QzIT1e8JcihVhbB7RlCkk&s=10";

// Blade Runner 2049
const ryangosling            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvmvk4E_jctv3kRmf6nDeFXuH6qZa7Idpwq4EnrmJehcElALiuF8DAcLnYmIRz6ZsKBuO2-W6duHjMao-wYlQHKizM5N_Nb9axQiisZZD7&s=10";
const harrisonford              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGv-h4K-IjyDrkMa350TL4y9dhaN6Vpk9Vq-SRLK0gWl0lpZXKjvde4wQVyi1L06gJWPkflMIKJ-IX-2zpywhQ-T2GFwihdDx1PUhVNcm2&s=10";
const anadearmas                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNFJNVvEBVKInQKk01dXmBfBBKineRKX7YY-_5XtQ2ug&s=10";
const jaredleto                 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBG9Swjyp5zIQxmANJyIlD1kymf5hH9UHFRQo6w0RAM8g6gOY1KH9GT3csZZ1JJodvayEf_fXlFa_-UudvuN4G2fbnGJQRqYc_GdGFXbYe&s=10";
const sylviahoeks               = "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQl6uBVqs3XAYUd3vWIjI8yN6sqOkty8utcQSBdnoNBEbIrAXmyCYfo7voo_S1YJJN2v0V5GozLuIFTpK-bFdok33kkOMqIJJmOhGi-aFjwVKIAdZqoKdrEhOqadu7atPLM0rBLxb3GUes&s=19";
const mackenziedavis            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHxw-X18EroCBAY7gFU4edwtOIz3OeSoojjrbWoN5lqBIlDaZB_IMvblVhtHbu3xoLqK5bGuh-uVxgjbAKvvwekCyzvRZALvvoMqGxzCDcgw&s=10";
const davebautista              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9NhniqOrt2pbFQMkfahhJOINXkMPSbhRagV95zjqpNWpuqhLNZgdtEVEGUCb0_gxarG_XpnoY8UQ7UWbF8PzXi2ISqIIzrdg1XVnPzRJI&s=10";

// Top Gun: Maverick
const tomcruise                 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT3qZffDdt7j9l4Hgjkdhd375Hip5j30duYV4JZmR2kw&s";
const milesteller               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS90qW66uh3J5FnCpIZrFTIOt1p1J_XZCCLTDpqUNl-uNxi7qdRKFbsyQNVNPdhw4lIYxX60Nsso8kA3JQmgBI1WhlM5rcGmFeYgvFzXakIKw&s=10";
const jenniferconnelly          = "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcS_dRFLbqVtMlr3Gq-Qrkw8ywmPgulckRmpG0Mz0u_lEd9BJTQZMH_h3ITDPgGpD7VznOyPh6f0o8gr7snRrx259p8aTEPkf6cwxiHRilQuXmUxpHyoo4RTjzVY5Ng__IKzjGM4AiN9ZE1w&s=19";
const jonhamm                   = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl686SsrT_LwCmCdUXwvEuq6tv-uUI3mPy5mQp4AkGXGVNuqcJugBJVpLeE7FHDRn7gtX0GQioJr1c2SqVDtj4NeiboreHrvmu219z1uLTGw&s=10";
const glenpowell                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVOz-18zcERifLBC668NJB38brrfppUmeyg5MGE0g3jdnPcr0fORm5HLC2rvgFWXtBDv4JBs0An0nz5BKnTDqiVFhIBU5BbOlldQwa_gjO&s=10";
const monicabarbaro             = "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQV7kVVFDStGGUI4wpl35CrbFYFq3KDN_NJSruztTSLWCXjM1fnfMHFdsChUeTIgMpldsL94QGFJ9sL50q39Aw6P333bcje7lvR1jEdMAOzJ6WGNozjF265rxs3IoMpk-RxTcAx9QOtybW5&s=19";
const lewispullman              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBt8698VqBy_N0dfxuJkMnUKHcp4mxtBpCVa7qEsy8JnZHyShIMn-o7KzJcKcTfdIxvOclDIU2_KPbDT_S0bf2aG3TppKhDOjEFSyZPFtH&s=10";
const edharris                  = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6B7huf3HvcYrX2b-_2NsLgqUXUvYY0Zo5_NgVw_7W1Z-xmoox7AlOdNea110Pi9rFQmnl19uN7VVvRs1UM5VIxnPOLOs8HVClJFHd1COf&s=10";

// Masters of the Universe
const nicholasgalitzine         = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQGSUYRaEQGBBoSk-mtIR9hqiKlwY_5WvzQyv2oUz_rw&s=10";
const camilamendes              = "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTExVMYs3uni0D9OXJ7gOdpjOGybwTibRblUDO5NVT_Y73EMg750R-9cQXBbpEMW9ZuYuZ78yfJ_fPngU1kqaOflx0P3S-TCsdBtXRbRTupoDiE3TjsZEwItn9oIsTirZqwq-vvhbF9cSA&s=19";
const idriselba                 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsSiIIJ7pW8A5khjfKwkvHmJqoRgenKtRXUZalVt43mlSp7DvEgzUEqDQSFXZgP5aRkKNdSvr1zzmcBHs9tyBTqza3FVBLmh7Q0oBs1gHltQ&s=10";
const jaredleto2                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOCtC7NhyJvtojssIVHnf_lnPuobWjTQNi_z-cQueFNqFgm6DGXP16Rn_xO-UyF9lawFFqXUICPoBeL3SgLasgn6ZQ18WaB65ITMX7_UFc&s=10";
const alisonbrie                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGm6yAC5A2_ErEbroJjyiUfMN7ARw_LO6mCqBuXqxnhBh5L8inbKHUb3XTL_6_LbTiubGLGEOT4nqmozOdwg6qmHw536FJuSo2sSZO4U_Cjw&s=10";
const samcwilson                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStEpTjeqnwvmqAmOl2s24d5EHDfoLh-UhrZTaXu-X3ys_SG3AMRLUfLE3JV94ZcEUefoLKWj9rk3tcwm2Jm_dA7Z6W66hmvNRKOBhlf7r5&s=10";
const johanneshaukurjohannesson = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ04Wa4ulpbxn5LgQBmZEpiMCdcJD176kEai_MTpPEDEMCRsjZvG1Ns3EBZlRYQb6rkt5Ra5olzsB89iH9VhUipip35E8T_azdXWS8f3OLe&s=10";
const kojoattah                 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9xWDK0kCCxPWRsoKyro8VgZc8uG7IUCmP8Hb9LVp0X6wWOUw8j2NN71JMYHDonlwmwe59tZmiEdgPkNzr_pMQP252dL6j9yU7NC8n77pd&s=10";

// ==========================================================================
//  MORE HOLLYWOOD ACTORS - paste the photo link between the quotes.
//  Then use it in a movie cast:  { name: "Leonardo DiCaprio", role: "Dom Cobb", img: leonardodicaprio }
// ==========================================================================

const leonardodicaprio     = "https://tse1.mm.bing.net/th?q=Leonardo+DiCaprio+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const johnnydepp           = "https://tse1.mm.bing.net/th?q=Johnny+Depp+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const chrishemsworth       = "https://tse1.mm.bing.net/th?q=Chris+Hemsworth+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const chrispratt           = "https://tse1.mm.bing.net/th?q=Chris+Pratt+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const markruffalo          = "https://tse1.mm.bing.net/th?q=Mark+Ruffalo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const scarlettjohansson    = "https://tse1.mm.bing.net/th?q=Scarlett+Johansson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jeremyrenner         = "https://tse1.mm.bing.net/th?q=Jeremy+Renner+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const samuelljackson       = "https://tse1.mm.bing.net/th?q=Samuel+L+Jackson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tomhiddleston        = "https://tse1.mm.bing.net/th?q=Tom+Hiddleston+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const benedictcumberbatch  = "https://tse1.mm.bing.net/th?q=Benedict+Cumberbatch+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tomholland           = "https://tse1.mm.bing.net/th?q=Tom+Holland+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const paulrudd             = "https://tse1.mm.bing.net/th?q=Paul+Rudd+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const dwaynejohnson        = "https://tse1.mm.bing.net/th?q=Dwayne+Johnson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const vindiesel            = "https://tse1.mm.bing.net/th?q=Vin+Diesel+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jasonstatham         = "https://tse1.mm.bing.net/th?q=Jason+Statham+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const keanureeves          = "https://tse1.mm.bing.net/th?q=Keanu+Reeves+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const denzelwashington     = "https://tse1.mm.bing.net/th?q=Denzel+Washington+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const morganfreeman        = "https://tse1.mm.bing.net/th?q=Morgan+Freeman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tomhanks             = "https://tse1.mm.bing.net/th?q=Tom+Hanks+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const arnoldschwarzenegger = "https://tse1.mm.bing.net/th?q=Arnold+Schwarzenegger+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sylvesterstallone    = "https://tse1.mm.bing.net/th?q=Sylvester+Stallone+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const brucewillis          = "https://tse1.mm.bing.net/th?q=Bruce+Willis+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const melgibson            = "https://tse1.mm.bing.net/th?q=Mel+Gibson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const clinteastwood        = "https://tse1.mm.bing.net/th?q=Clint+Eastwood+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const alpacino             = "https://tse1.mm.bing.net/th?q=Al+Pacino+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const robertdeniro         = "https://tse1.mm.bing.net/th?q=Robert+De+Niro+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jacknicholson        = "https://tse1.mm.bing.net/th?q=Jack+Nicholson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const anthonyhopkins       = "https://tse1.mm.bing.net/th?q=Anthony+Hopkins+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jakegyllenhaal       = "https://tse1.mm.bing.net/th?q=Jake+Gyllenhaal+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const joaquinphoenix       = "https://tse1.mm.bing.net/th?q=Joaquin+Phoenix+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const danielcraig          = "https://tse1.mm.bing.net/th?q=Daniel+Craig+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const henrycavill          = "https://tse1.mm.bing.net/th?q=Henry+Cavill+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const benaffleck           = "https://tse1.mm.bing.net/th?q=Ben+Affleck+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const georgeclooney        = "https://tse1.mm.bing.net/th?q=George+Clooney+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const markwahlberg         = "https://tse1.mm.bing.net/th?q=Mark+Wahlberg+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const zacefron             = "https://tse1.mm.bing.net/th?q=Zac+Efron+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const timotheechalamet     = "https://tse1.mm.bing.net/th?q=Timothee+Chalamet+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const robertpattinson      = "https://tse1.mm.bing.net/th?q=Robert+Pattinson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const danielradcliffe      = "https://tse1.mm.bing.net/th?q=Daniel+Radcliffe+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const eddieredmayne        = "https://tse1.mm.bing.net/th?q=Eddie+Redmayne+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const andrewgarfield       = "https://tse1.mm.bing.net/th?q=Andrew+Garfield+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tobeymaguire         = "https://tse1.mm.bing.net/th?q=Tobey+Maguire+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const michaelfassbender    = "https://tse1.mm.bing.net/th?q=Michael+Fassbender+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jamesmcavoy          = "https://tse1.mm.bing.net/th?q=James+McAvoy+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jamiefoxx            = "https://tse1.mm.bing.net/th?q=Jamie+Foxx+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const eddiemurphy          = "https://tse1.mm.bing.net/th?q=Eddie+Murphy+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const kevinhart            = "https://tse1.mm.bing.net/th?q=Kevin+Hart+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jimcarrey            = "https://tse1.mm.bing.net/th?q=Jim+Carrey+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const adamsandler          = "https://tse1.mm.bing.net/th?q=Adam+Sandler+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const benstiller           = "https://tse1.mm.bing.net/th?q=Ben+Stiller+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const stevecarell          = "https://tse1.mm.bing.net/th?q=Steve+Carell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const willferrell          = "https://tse1.mm.bing.net/th?q=Will+Ferrell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jonahhill            = "https://tse1.mm.bing.net/th?q=Jonah+Hill+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sethrogen            = "https://tse1.mm.bing.net/th?q=Seth+Rogen+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const bradleycooper        = "https://tse1.mm.bing.net/th?q=Bradley+Cooper+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ethanhawke           = "https://tse1.mm.bing.net/th?q=Ethan+Hawke+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const russellcrowe         = "https://tse1.mm.bing.net/th?q=Russell+Crowe+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const liamneeson           = "https://tse1.mm.bing.net/th?q=Liam+Neeson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const gerardbutler         = "https://tse1.mm.bing.net/th?q=Gerard+Butler+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const orlandobloom         = "https://tse1.mm.bing.net/th?q=Orlando+Bloom+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const viggomortensen       = "https://tse1.mm.bing.net/th?q=Viggo+Mortensen+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ianmckellen          = "https://tse1.mm.bing.net/th?q=Ian+McKellen+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const patrickstewart       = "https://tse1.mm.bing.net/th?q=Patrick+Stewart+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const samueljackson        = "https://tse1.mm.bing.net/th?q=Samuel+Jackson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const judelaw              = "https://tse1.mm.bing.net/th?q=Jude+Law+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const colinfarrell         = "https://tse1.mm.bing.net/th?q=Colin+Farrell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tomhardy             = "https://tse1.mm.bing.net/th?q=Tom+Hardy+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const devpatel             = "https://tse1.mm.bing.net/th?q=Dev+Patel+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const oscarisaac           = "https://tse1.mm.bing.net/th?q=Oscar+Isaac+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const pedropascal          = "https://tse1.mm.bing.net/th?q=Pedro+Pascal+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jasonmomoa           = "https://tse1.mm.bing.net/th?q=Jason+Momoa+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const johncena             = "https://tse1.mm.bing.net/th?q=John+Cena+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const kevincostner         = "https://tse1.mm.bing.net/th?q=Kevin+Costner+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const nicolascage          = "https://tse1.mm.bing.net/th?q=Nicolas+Cage+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const johntravolta         = "https://tse1.mm.bing.net/th?q=John+Travolta+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const michaeldouglas       = "https://tse1.mm.bing.net/th?q=Michael+Douglas+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const dustinhoffman        = "https://tse1.mm.bing.net/th?q=Dustin+Hoffman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const robinwilliams        = "https://tse1.mm.bing.net/th?q=Robin+Williams+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const billmurray           = "https://tse1.mm.bing.net/th?q=Bill+Murray+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const dannydevito          = "https://tse1.mm.bing.net/th?q=Danny+DeVito+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const stevemartin          = "https://tse1.mm.bing.net/th?q=Steve+Martin+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jeffgoldblum         = "https://tse1.mm.bing.net/th?q=Jeff+Goldblum+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const samneill             = "https://tse1.mm.bing.net/th?q=Sam+Neill+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const willemdafoe           = "https://tse1.mm.bing.net/th?q=Willem+Dafoe+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const woodyharrelson       = "https://tse1.mm.bing.net/th?q=Woody+Harrelson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const antoniobanderas      = "https://tse1.mm.bing.net/th?q=Antonio+Banderas+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const beniciodeltoro       = "https://tse1.mm.bing.net/th?q=Benicio+Del+Toro+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jeffreydeanmorgan    = "https://tse1.mm.bing.net/th?q=Jeffrey+Dean+Morgan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const anyataylorjoy        = "https://tse1.mm.bing.net/th?q=Anya+Taylor+Joy+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const margotrobbie         = "https://tse1.mm.bing.net/th?q=Margot+Robbie+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const emmastone            = "https://tse1.mm.bing.net/th?q=Emma+Stone+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const emmawatson           = "https://tse1.mm.bing.net/th?q=Emma+Watson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jenniferlawrence     = "https://tse1.mm.bing.net/th?q=Jennifer+Lawrence+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const natalieportman       = "https://tse1.mm.bing.net/th?q=Natalie+Portman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const angelinajolie        = "https://tse1.mm.bing.net/th?q=Angelina+Jolie+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const charlizetheron       = "https://tse1.mm.bing.net/th?q=Charlize+Theron+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const nicolekidman         = "https://tse1.mm.bing.net/th?q=Nicole+Kidman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const juliaroberts         = "https://tse1.mm.bing.net/th?q=Julia+Roberts+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sandrabullock        = "https://tse1.mm.bing.net/th?q=Sandra+Bullock+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const merylstreep          = "https://tse1.mm.bing.net/th?q=Meryl+Streep+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const cateblanchett        = "https://tse1.mm.bing.net/th?q=Cate+Blanchett+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const katewinslet          = "https://tse1.mm.bing.net/th?q=Kate+Winslet+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const zendaya              = "https://tse1.mm.bing.net/th?q=Zendaya+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const brielarson           = "https://tse1.mm.bing.net/th?q=Brie+Larson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const elizabetholsen       = "https://tse1.mm.bing.net/th?q=Elizabeth+Olsen+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const zoesaldana           = "https://tse1.mm.bing.net/th?q=Zoe+Saldana+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const halleberry           = "https://tse1.mm.bing.net/th?q=Halle+Berry+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jessicaalba          = "https://tse1.mm.bing.net/th?q=Jessica+Alba+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const meganfox             = "https://tse1.mm.bing.net/th?q=Megan+Fox+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const amyadams             = "https://tse1.mm.bing.net/th?q=Amy+Adams+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const reesewitherspoon     = "https://tse1.mm.bing.net/th?q=Reese+Witherspoon+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jenniferaniston      = "https://tse1.mm.bing.net/th?q=Jennifer+Aniston+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jenniferlopez        = "https://tse1.mm.bing.net/th?q=Jennifer+Lopez+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const salmahayek           = "https://tse1.mm.bing.net/th?q=Salma+Hayek+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const evagreen             = "https://tse1.mm.bing.net/th?q=Eva+Green+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rachelmcadams        = "https://tse1.mm.bing.net/th?q=Rachel+McAdams+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const keiraknightley       = "https://tse1.mm.bing.net/th?q=Keira+Knightley+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const saoirseronan         = "https://tse1.mm.bing.net/th?q=Saoirse+Ronan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sydneysweeney        = "https://tse1.mm.bing.net/th?q=Sydney+Sweeney+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jennaortega          = "https://tse1.mm.bing.net/th?q=Jenna+Ortega+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const lupitanyongo         = "https://tse1.mm.bing.net/th?q=Lupita+Nyongo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const violadavis           = "https://tse1.mm.bing.net/th?q=Viola+Davis+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const octaviaspencer       = "https://tse1.mm.bing.net/th?q=Octavia+Spencer+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const gwynethpaltrow       = "https://tse1.mm.bing.net/th?q=Gwyneth+Paltrow+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const kristenstewart       = "https://tse1.mm.bing.net/th?q=Kristen+Stewart+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const milakunis            = "https://tse1.mm.bing.net/th?q=Mila+Kunis+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const oliviawilde          = "https://tse1.mm.bing.net/th?q=Olivia+Wilde+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sigourneyweaver      = "https://tse1.mm.bing.net/th?q=Sigourney+Weaver+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const lindahamilton        = "https://tse1.mm.bing.net/th?q=Linda+Hamilton+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const millajovovich        = "https://tse1.mm.bing.net/th?q=Milla+Jovovich+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const michellerodriguez    = "https://tse1.mm.bing.net/th?q=Michelle+Rodriguez+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const karengillan          = "https://tse1.mm.bing.net/th?q=Karen+Gillan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const evangelinelilly      = "https://tse1.mm.bing.net/th?q=Evangeline+Lilly+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tessathompson        = "https://tse1.mm.bing.net/th?q=Tessa+Thompson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const naomiwatts           = "https://tse1.mm.bing.net/th?q=Naomi+Watts+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const davidcorenswet = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4DTgBS4v-YuKCCxt7tn6XYZ3Dvv8GU1QPUtU4aAulsQ&s=10";
const rachelbrosnahan ="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTJllSbX3rE_arY3wXRNxfVX2D2MQj7XF1jzNofIKacLOlvKkwLq0r9kJqDErKcMZUCW1bYo01ozguQieL_YHg0hGM4qEMxL1hC09YJloBoYzvX4R0pvNV0QOpXxdNo3QAVVRZW6HUNzMSz&s=19";
const nicholashoult ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9weFsDkhYNBI4IYhBHT8WkQFEnwd_imzp7pRa3scneO4kUpdN5ehbXHfo81-3-tpm8FU8S1ZP--dGAhSg5j2Vw-JcxENtgTT226oU-VbO&s=10";
const edigathegi="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROtCTsKu--bO-a3E0KM4cN2dkM3b3sPyNnUipzgDsYsJrMeC-nNXUVd8qUgDldjUNSgTtBWOAAyxk54s-Vy_M10_KycKTINp65n1Rm0cPl&s=10";
const anthonycarrigan = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-2xEZQwgmH51M8DllbH4rWMG_hoIdLEOETZpF9U67MwmPOD4eSVBpoHL4qGx9X59PvYa85Nb55LNDVFyIK5omhhX60pFfdgHwmyTR3pVPcw&s=10";
const nathanfillion="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQKE53eBY6bXN6sug-DUiwNjbpux2jIgwDM_rbIS0sueepZLpAK95DJEN7RMKlMWdTNIeM2juOM8O4pOMfq8bn_6BC4xXUB87z7shB96SJRLhkkyn9_spJEyxmx9povTI2MLwcMLhRso0U&s=19";
const isabelamerced ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-0tBXJwn38AbdbZB3L8YRd6GAjU0nn-kDvGYrOu_msOMpA70-Bbj7JjCK2MHTD4XHzX4EOp5IcJTVeMru2lPpXklTkB3bxZsmy3jwsL-f&s=10";
const skylergisondo = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPzKXtvWTKXQmF9TT3BeQKAurDQezRWIiW9NUffiVFV13wuGIzSrM3lK4AcWfu7o4lR-4ks4XtX6qSy7ypLyIqiHnFkkOrlmQzejpbWyO5Mw&s=10";
const michaelshannon="";
const  dianelane ="";
const laurencefishburne ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5IMvJMtru1Bcf2MhfQMREb6l50EEh4nawj9FIRuHFDLKGkirUQEu2eusu_8sc6AHLx677aRcq32BCQDmh78ZGN8XG5zDcQmPUAzSTAUiX&s=10";
const antjetraue ="";
const  maggiegyllenhaal = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQadGSKUv1EOcCC9XOPwDbEbXAPDjBibhmiheqX3S3wLY1yFwsNtt7gLFoiVjtfJfwMmrGSu82ApGAZobcdxFwIHHqGKhctzVSme1LFiiZy&s=10";
const heathledger="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWjyG5NLBcz6gtOhSqYtdlhzAnOy3LNrtkmW-BH7snLgoEZ6oOOahcs8hc11ImlpiWWNc2iuVFZoTHxk7LiPdmJKQ05dltlKGEYVbgcdsdHw&s=10";
const aaroneckhart = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdl7SKGX4OnZOxOKzUteolgqeVgJcuaGpFHAeFhmglR_ZYcSSO81r9wzjJGe8o-oOT7ASIXo6wtvH_GFEgZC6RcUHp6P9om6Jzs7td56xbkw&s=10";
const garyoldman = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ12di_12T9UuyRGRHdXp88fdeY-8_3pVpFDyu2JTq53a0Cmj9QJtQhmhc4POpnseljMSwkXnRTnSnMQW1FQEaqAQZ1rNNT7wOpKWvWaQI_&s=10";
const ericroberts = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwWOopBFmyPYykTU06KN0ZWlMDe3i7bfUUEYaaaN7N77GMaFsLnrHJewkR1-2hfz2fvFAPPJQn0ZOvThfDxFa2fcHFz1jYnjqyPLKRYf-1&s=10";
const brettcullen = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl7ERY2O9SVAhTPuBkYcjdpsU6fpEHjXVlSY2rtucw-dhG3S2Vz6NF4OUwP0TCvDBNzIiLtXRI33W76iv8BtxGALPxpLzs7dHmpHnW2fODkA&s=10";
const francesconroy = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs9Wfw9D64Q1GhPx-L8z2-Nqj83yqAVUy1s2esNvPFE1w-qEy88WYa-wqjCKvfg6HQAVLyhIGN8Ndm4twTrEnlB3-3oYNWDpMSkn6mGW-XXQ&s=10";
const sheawhigham = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFeS9EzB3sb_GlUPG4rk81NjtD8hn1tXeoOa9veSwRpnNv_OQ_led75bL5geeBbWURRnLbcTfoQlixPCIzR7KhnbpwcFfdY0Lj7EbWlEwG&s=10";
const billcamp = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2vKDJrOtPccXUIIx7Y5FA4rTyBQJABQNGTtX9t0FpC1JwSGhXsdvUheRShCyIt1UuTu-gIpVZHDsK2DXd6D4SwAoyJt7t0vX-v-l-S9FK&s=10";
const glennfleshler = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPR5WA1TDi3wUGdCkm2VO1P_9_6EJehLW279Q0fMK71TvVLKwTbeHXCWBGu71BGO72AskCP4rEaq-fZGBTygMjZM2CHJwnmkcf8hltsJO7&s=10";
const kerrywashington  = "https://tse1.mm.bing.net/th?q=kerry+washington+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const chriscooper      = "https://tse1.mm.bing.net/th?q=chris+cooper+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const cristelaalonzo   = "https://tse1.mm.bing.net/th?q=cristela+alonzo+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// BlackBerry
const jaybaruchel       = "https://tse1.mm.bing.net/th?q=Jay+Baruchel+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const glennhowerton     = "https://tse1.mm.bing.net/th?q=Glenn+Howerton+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const mattjohnson       = "https://tse1.mm.bing.net/th?q=Matt+Johnson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const richsommer        = "https://tse1.mm.bing.net/th?q=Rich+Sommer+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const michaelironside   = "https://tse1.mm.bing.net/th?q=Michael+Ironside+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const saulrubinek       = "https://tse1.mm.bing.net/th?q=Saul+Rubinek+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const caryelwes         = "https://tse1.mm.bing.net/th?q=Cary+Elwes+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sungwoncho        = "https://tse1.mm.bing.net/th?q=SungWon+Cho+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Luca
const jacobtremblay     = "https://tse1.mm.bing.net/th?q=Jacob+Tremblay+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const emmaberman        = "https://tse1.mm.bing.net/th?q=Emma+Berman+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const marcobarricelli   = "https://tse1.mm.bing.net/th?q=Marco+Barricelli+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const mayarudolph       = "https://tse1.mm.bing.net/th?q=Maya+Rudolph+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jimgaffigan       = "https://tse1.mm.bing.net/th?q=Jim+Gaffigan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const saverioraimondo   = "https://tse1.mm.bing.net/th?q=Saverio+Raimondo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sachabaroncohen   = "https://tse1.mm.bing.net/th?q=Sacha+Baron+Cohen+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Social Network
const jesseeisenberg    = "https://tse1.mm.bing.net/th?q=Jesse+Eisenberg+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const justintimberlake  = "https://tse1.mm.bing.net/th?q=Justin+Timberlake+portrait&w=500&h=500&c=7&rs=1&p=0";
const armiehammer       = "https://tse1.mm.bing.net/th?q=Armie+Hammer+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const maxminghella      = "https://tse1.mm.bing.net/th?q=Max+Minghella+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rooneymara        = "https://tse1.mm.bing.net/th?q=Rooney+Mara+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const josephmazzello    = "https://tse1.mm.bing.net/th?q=Joseph+Mazzello+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const brendasong        = "https://tse1.mm.bing.net/th?q=Brenda+Song+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Prisoners
const mariabello        = "https://tse1.mm.bing.net/th?q=Maria+Bello+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const terrencehoward    = "https://tse1.mm.bing.net/th?q=Terrence+Howard+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const melissaleo        = "https://tse1.mm.bing.net/th?q=Melissa+Leo+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const pauldano          = "https://tse1.mm.bing.net/th?q=Paul+Dano+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const dylanminnette     = "https://tse1.mm.bing.net/th?q=Dylan+Minnette+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const emilymortimer       = "https://tse1.mm.bing.net/th?q=Emily+Mortimer+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const eddieizzard         = "https://tse1.mm.bing.net/th?q=Eddie+Izzard+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const johnturturro        = "https://tse1.mm.bing.net/th?q=John+Turturro+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const thomaskretschmann   = "https://tse1.mm.bing.net/th?q=Thomas+Kretschmann+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const joemantegna         = "https://tse1.mm.bing.net/th?q=Joe+Mantegna+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// ==========================================================================
//  ACTORS FOR THE LATEST MOVIES - paste each photo link between the quotes.
// ==========================================================================
// The Black Phone / Black Phone 2
const masonthames             = "https://tse1.mm.bing.net/th?q=Mason+Thames+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const madeleinemcgraw         = "https://tse1.mm.bing.net/th?q=Madeleine+McGraw+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jeremydavies            = "https://tse1.mm.bing.net/th?q=Jeremy+Davies+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const erogermitchell          = "https://tse1.mm.bing.net/th?q=E+Roger+Mitchell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const miguelmora              = "https://tse1.mm.bing.net/th?q=Miguel+Mora+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const demianbichir            = "https://tse1.mm.bing.net/th?q=Demian+Bichir+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ariannarivas            = "https://tse1.mm.bing.net/th?q=Arianna+Rivas+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const annalore                = "https://tse1.mm.bing.net/th?q=Anna+Lore+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// Free Guy
const jodiecomer             = "https://tse1.mm.bing.net/th?q=Jodie+Comer+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const joekeery               = "https://tse1.mm.bing.net/th?q=Joe+Keery+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const lilrelhowery           = "https://tse1.mm.bing.net/th?q=Lil+Rel+Howery+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const utkarshambudkar        = "https://tse1.mm.bing.net/th?q=Utkarsh+Ambudkar+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const taikawaititi           = "https://tse1.mm.bing.net/th?q=Taika+Waititi+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Wolf of Wall Street
const kylechandler           = "https://tse1.mm.bing.net/th?q=Kyle+Chandler+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const robreiner              = "https://tse1.mm.bing.net/th?q=Rob+Reiner+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jonfavreau             = "https://tse1.mm.bing.net/th?q=Jon+Favreau+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jeandujardin           = "https://tse1.mm.bing.net/th?q=Jean+Dujardin+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// IT
const billskarsgard          = "https://tse1.mm.bing.net/th?q=Bill+Skarsgard+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jaedenmartell          = "https://tse1.mm.bing.net/th?q=Jaeden+Martell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jeremyraytaylor        = "https://tse1.mm.bing.net/th?q=Jeremy+Ray+Taylor+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sophialillis           = "https://tse1.mm.bing.net/th?q=Sophia+Lillis+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const finnwolfhard           = "https://tse1.mm.bing.net/th?q=Finn+Wolfhard+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const wyattoleff             = "https://tse1.mm.bing.net/th?q=Wyatt+Oleff+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const chosenjacobs           = "https://tse1.mm.bing.net/th?q=Chosen+Jacobs+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// IT Chapter Two
const billhader              = "https://tse1.mm.bing.net/th?q=Bill+Hader+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const isaiahmustafa          = "https://tse1.mm.bing.net/th?q=Isaiah+Mustafa+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jayryan                = "https://tse1.mm.bing.net/th?q=Jay+Ryan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jamesransone           = "https://tse1.mm.bing.net/th?q=James+Ransone+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const andybean               = "https://tse1.mm.bing.net/th?q=Andy+Bean+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Black Widow
const davidharbour           = "https://tse1.mm.bing.net/th?q=David+Harbour+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rachelweisz            = "https://tse1.mm.bing.net/th?q=Rachel+Weisz+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const otfagbenle             = "https://tse1.mm.bing.net/th?q=O+T+Fagbenle+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const olgakurylenko          = "https://tse1.mm.bing.net/th?q=Olga+Kurylenko+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const williamhurt            = "https://tse1.mm.bing.net/th?q=William+Hurt+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Project Hail Mary
const sandrahuller           = "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRNbizfKZI5THTxiyfRrfTzE-yk0XYuLwVb-fpEUeo88zatrCxiUB6HyYq7BnKSPTC_nPgle-nl_jW4FQvpVEfmrvT5eFk9Tb7xm9OV_6f9Ma5IRroSfjfMtUOI_xnqHO9xA_bwJIGdBH4&s=19";
const lionelboyce            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVCA_HNN2G0kt5rlBEYl-h4q0Q7mbL6RuM2kms35W8PQNjv20gE6B5SbVGWMZ6bwPUPm-tr0qtljLKlA7gQnhq4F2bY8vkANrqk6Ry8XhP&s=10";
const kenleung               = "https://tse1.mm.bing.net/th?q=Ken+Leung+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const milanavayntrub         = "https://tse1.mm.bing.net/th?q=Milana+Vayntrub+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const priyakansara           = "https://tse1.mm.bing.net/th?q=Priya+Kansara+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jamesortiz             = "https://tse1.mm.bing.net/th?q=James+Ortiz+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Ballerina
const anjelicahuston         = "https://tse1.mm.bing.net/th?q=Anjelica+Huston+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const gabrielbyrne           = "https://tse1.mm.bing.net/th?q=Gabriel+Byrne+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const lancereddick           = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3a2KhArBLf1krCy7GYmMLcyO9pHClSi_PLX858U7rlQ&s=10";
const ianmcshane             = "https://tse1.mm.bing.net/th?q=Ian+McShane+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const normanreedus           = "https://tse1.mm.bing.net/th?q=Norman+Reedus+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const catalinasandinomoreno  = "https://tse1.mm.bing.net/th?q=Catalina+Sandino+Moreno+actress+portrait&w=500&h=500&c=7&rs=1&p=0";


// Thunderbolts*
const sebastianstan          = "https://tse1.mm.bing.net/th?q=Sebastian+Stan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const wyattrussell           = "https://tse1.mm.bing.net/th?q=Wyatt+Russell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const geraldineviswanathan   = "https://tse1.mm.bing.net/th?q=Geraldine+Viswanathan+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const julialouisdreyfus      = "https://tse1.mm.bing.net/th?q=Julia+Louis+Dreyfus+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const hannahjohnkamen        = "https://tse1.mm.bing.net/th?q=Hannah+John-Kamen+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Predator: Badlands
const ellefanning                   = "https://tse1.mm.bing.net/th?q=Elle+Fanning+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const dimitriusschusterkoloamatangi = "https://tse1.mm.bing.net/th?q=Dimitrius+Schuster-Koloamatangi+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Godzilla Minus One
const ryunosukekamiki        = "https://tse1.mm.bing.net/th?q=Ryunosuke+Kamiki+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const minamihamabe           = "https://tse1.mm.bing.net/th?q=Minami+Hamabe+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const yukiyamada             = "https://tse1.mm.bing.net/th?q=Yuki+Yamada+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const munetakaaoki           = "https://tse1.mm.bing.net/th?q=Munetaka+Aoki+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const hidetakayoshioka       = "https://tse1.mm.bing.net/th?q=Hidetaka+Yoshioka+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sakuraando             = "https://tse1.mm.bing.net/th?q=Sakura+Ando+actress+portrait&w=500&h=500&c=7&rs=1&p=0";


// Spider-Man: Homecoming

const marisatomei        = "https://tse1.mm.bing.net/th?q=Marisa+Tomei+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jacobbatalon       = "https://tse1.mm.bing.net/th?q=Jacob+Batalon+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tonyrevolori       = "https://tse1.mm.bing.net/th?q=Tony+Revolori+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const laurenharrier      = "https://tse1.mm.bing.net/th?q=Laura+Harrier+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const bokeemwoodbine     = "https://tse1.mm.bing.net/th?q=Bokeem+Woodbine+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Bloodshot
// Bloodshot
const eizagonzalez       = "https://tse1.mm.bing.net/th?q=Eiza+Gonzalez+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const samheughan         = "https://tse1.mm.bing.net/th?q=Sam+Heughan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tobykebbell        = "https://tse1.mm.bing.net/th?q=Toby+Kebbell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const guypearce          = "https://tse1.mm.bing.net/th?q=Guy+Pearce+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const lamornemorris      = "https://tse1.mm.bing.net/th?q=Lamorne+Morris+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const talulahriley       = "https://tse1.mm.bing.net/th?q=Talulah+Riley+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// The Dark Knight Rises
// The Dark Knight Rises
const josephgordonlevitt = "https://tse1.mm.bing.net/th?q=Joseph+Gordon+Levitt+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const marioncotillard    = "https://tse1.mm.bing.net/th?q=Marion+Cotillard+actress+portrait&w=500&h=500&c=7&rs=1&p=0";


// John Wick
const michaelnyqvist  = "https://tse1.mm.bing.net/th?q=Michael+Nyqvist+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const alfieallen      = "https://tse1.mm.bing.net/th?q=Alfie+Allen+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const deanwinters     = "https://tse1.mm.bing.net/th?q=Dean+Winters+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const adriannepalicki = "https://tse1.mm.bing.net/th?q=Adrianne+Palicki+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const bridgetmoynahan = "https://tse1.mm.bing.net/th?q=Bridget+Moynahan+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const johnleguizamo   = "https://tse1.mm.bing.net/th?q=John+Leguizamo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";


// John Wick: Chapter 2
const riccardoscamarcio = "https://tse1.mm.bing.net/th?q=Riccardo+Scamarcio+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rubyrose          = "https://tse1.mm.bing.net/th?q=Ruby+Rose+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const common            = "https://tse1.mm.bing.net/th?q=Common+rapper+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const franconero        = "https://tse1.mm.bing.net/th?q=Franco+Nero+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const peterstormare     = "https://tse1.mm.bing.net/th?q=Peter+Stormare+actor+portrait&w=500&h=500&c=7&rs=1&p=0";


// John Wick: Chapter 3 - Parabellum
const markdacascos    = "https://tse1.mm.bing.net/th?q=Mark+Dacascos+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const asiakatedillon  = "https://tse1.mm.bing.net/th?q=Asia+Kate+Dillon+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jeromeflynn     = "https://tse1.mm.bing.net/th?q=Jerome+Flynn+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// John Wick: Chapter 4
const donnieyen         = "https://tse1.mm.bing.net/th?q=Donnie+Yen+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const hiroyukisanada    = "https://tse1.mm.bing.net/th?q=Hiroyuki+Sanada+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const shamieranderson   = "https://tse1.mm.bing.net/th?q=Shamier+Anderson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rinasawayama      = "https://tse1.mm.bing.net/th?q=Rina+Sawayama+portrait&w=500&h=500&c=7&rs=1&p=0";
const scottadkins       = "https://tse1.mm.bing.net/th?q=Scott+Adkins+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const clancybrown       = "https://tse1.mm.bing.net/th?q=Clancy+Brown+actor+portrait&w=500&h=500&c=7&rs=1&p=0";


// Spider-Man: Far From Home
const cobiesmulders = "https://tse1.mm.bing.net/th?q=Cobie+Smulders+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const martinstarr   = "https://tse1.mm.bing.net/th?q=Martin+Starr+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jbsmoove      = "https://tse1.mm.bing.net/th?q=JB+Smoove+actor+portrait&w=500&h=500&c=7&rs=1&p=0";


// Bruce Almighty
const philipbakerhall = "https://tse1.mm.bing.net/th?q=Philip+Baker+Hall+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const catherinebell   = "https://tse1.mm.bing.net/th?q=Catherine+Bell+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const lisaannwalter   = "https://tse1.mm.bing.net/th?q=Lisa+Ann+Walter+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const noradunn        = "https://tse1.mm.bing.net/th?q=Nora+Dunn+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const eddiejemison    = "https://tse1.mm.bing.net/th?q=Eddie+Jemison+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
// Rebel Moon (Part One and Part Two)
const sofiaboutella    = "https://tse1.mm.bing.net/th?q=Sofia+Boutella+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const charliehunnam    = "https://tse1.mm.bing.net/th?q=Charlie+Hunnam+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const michielhuisman   = "https://tse1.mm.bing.net/th?q=Michiel+Huisman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const doonabae         = "https://tse1.mm.bing.net/th?q=Doona+Bae+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const staznair         = "https://tse1.mm.bing.net/th?q=Staz+Nair+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rayfisher        = "https://tse1.mm.bing.net/th?q=Ray+Fisher+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const cleopatracoleman = "https://tse1.mm.bing.net/th?q=Cleopatra+Coleman+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const stuartmartin     = "https://tse1.mm.bing.net/th?q=Stuart+Martin+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Spider-Man trilogy (2002 / 2004 / 2007)
const kirstendunst      = "https://tse1.mm.bing.net/th?q=Kirsten+Dunst+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jamesfranco       = "https://tse1.mm.bing.net/th?q=James+Franco+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const cliffrobertson    = "https://tse1.mm.bing.net/th?q=Cliff+Robertson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rosemaryharris    = "https://tse1.mm.bing.net/th?q=Rosemary+Harris+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jksimmons         = "https://tse1.mm.bing.net/th?q=J+K+Simmons+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const brucecampbell     = "https://tse1.mm.bing.net/th?q=Bruce+Campbell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const alfredmolina      = "https://tse1.mm.bing.net/th?q=Alfred+Molina+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const donnamurphy       = "https://tse1.mm.bing.net/th?q=Donna+Murphy+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const danielgillies     = "https://tse1.mm.bing.net/th?q=Daniel+Gillies+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const dylanbaker        = "https://tse1.mm.bing.net/th?q=Dylan+Baker+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const elizabethbanks    = "https://tse1.mm.bing.net/th?q=Elizabeth+Banks+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const thomashadenchurch = "https://tse1.mm.bing.net/th?q=Thomas+Haden+Church+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tophergrace       = "https://tse1.mm.bing.net/th?q=Topher+Grace+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const brycedallashoward = "https://tse1.mm.bing.net/th?q=Bryce+Dallas+Howard+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jamescromwell     = "https://tse1.mm.bing.net/th?q=James+Cromwell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";


// Twisters
const daisyedgarjones = "https://tse1.mm.bing.net/th?q=Daisy+Edgar-Jones+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const anthonyramos    = "https://tse1.mm.bing.net/th?q=Anthony+Ramos+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const brandonperea    = "https://tse1.mm.bing.net/th?q=Brandon+Perea+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const mauratierney    = "https://tse1.mm.bing.net/th?q=Maura+Tierney+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const sashalane       = "https://tse1.mm.bing.net/th?q=Sasha+Lane+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const katyobrian      = "https://tse1.mm.bing.net/th?q=Katy+O'Brian+actress+portrait&w=500&h=500&c=7&rs=1&p=0";


// War Machine
const alanritchson    = "https://tse1.mm.bing.net/th?q=Alan+Ritchson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const dennisquaid     = "https://tse1.mm.bing.net/th?q=Dennis+Quaid+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const stephanjames    = "https://tse1.mm.bing.net/th?q=Stephan+James+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jaicourtney     = "https://tse1.mm.bing.net/th?q=Jai+Courtney+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const esaimorales     = "https://tse1.mm.bing.net/th?q=Esai+Morales+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const keiynanlonsdale = "https://tse1.mm.bing.net/th?q=Keiynan+Lonsdale+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const danielwebber    = "https://tse1.mm.bing.net/th?q=Daniel+Webber+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const jaafarjackson    = "https://tse1.mm.bing.net/th?q=Jaafar+Jackson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const colmandomingo    = "https://tse1.mm.bing.net/th?q=Colman+Domingo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const nialong          = "https://tse1.mm.bing.net/th?q=Nia+Long+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const julianokruevaldi = "https://tse1.mm.bing.net/th?q=Juliano+Valdi+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const katgraham        = "https://tse1.mm.bing.net/th?q=Kat+Graham+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const larenztate       = "https://tse1.mm.bing.net/th?q=Larenz+Tate+actor+portrait&w=500&h=500&c=7&rs=1&p=0";


// The Founder
const nickofferman     = "https://tse1.mm.bing.net/th?q=Nick+Offerman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const johncarrolllynch = "https://tse1.mm.bing.net/th?q=John+Carroll+Lynch+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const lauradern        = "https://tse1.mm.bing.net/th?q=Laura+Dern+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const lindacardellini  = "https://tse1.mm.bing.net/th?q=Linda+Cardellini+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const bjnovak          = "https://tse1.mm.bing.net/th?q=BJ+Novak+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const patrickwilson    = "https://tse1.mm.bing.net/th?q=Patrick+Wilson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";


// Barbie
const americaferrera   = "https://tse1.mm.bing.net/th?q=America+Ferrera+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const katemckinnon     = "https://tse1.mm.bing.net/th?q=Kate+McKinnon+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const issarae           = "https://tse1.mm.bing.net/th?q=Issa+Rae+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const rheaperlman       = "https://tse1.mm.bing.net/th?q=Rhea+Perlman+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const simuliu           = "https://tse1.mm.bing.net/th?q=Simu+Liu+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const kingsleybenadir   = "https://tse1.mm.bing.net/th?q=Kingsley+Ben-Adir+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const alexandrashipp    = "https://tse1.mm.bing.net/th?q=Alexandra+Shipp+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const michaelcera       = "https://tse1.mm.bing.net/th?q=Michael+Cera+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
// Dungeons & Dragons

const regejeanpage         = "https://tse1.mm.bing.net/th?q=Reg%C3%A9-Jean+Page+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const justicesmith         = "https://tse1.mm.bing.net/th?q=Justice+Smith+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const hughgrant            = "https://tse1.mm.bing.net/th?q=Hugh+Grant+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const daisyhead            = "https://tse1.mm.bing.net/th?q=Daisy+Head+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// Sonic
const benschwartz          = "https://tse1.mm.bing.net/th?q=Ben+Schwartz+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jamesmarsden         = "https://tse1.mm.bing.net/th?q=James+Marsden+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tikasumpter          = "https://tse1.mm.bing.net/th?q=Tika+Sumpter+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const adampally            = "https://tse1.mm.bing.net/th?q=Adam+Pally+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const natasharothwell      = "https://tse1.mm.bing.net/th?q=Natasha+Rothwell+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const colleenoshaughnessey = "https://tse1.mm.bing.net/th?q=Colleen+O'Shaughnessey+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const shemarmoore          = "https://tse1.mm.bing.net/th?q=Shemar+Moore+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Arrival

const forestwhitaker   = "https://tse1.mm.bing.net/th?q=Forest+Whitaker+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const michaelstuhlbarg = "https://tse1.mm.bing.net/th?q=Michael+Stuhlbarg+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Smile
const sosiebacon    = "https://tse1.mm.bing.net/th?q=Sosie+Bacon+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jessietusher  = "https://tse1.mm.bing.net/th?q=Jessie+T.+Usher+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const kylegallner   = "https://tse1.mm.bing.net/th?q=Kyle+Gallner+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const caitlinstasey = "https://tse1.mm.bing.net/th?q=Caitlin+Stasey+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const kalpenn       = "https://tse1.mm.bing.net/th?q=Kal+Penn+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const robinweigert  = "https://tse1.mm.bing.net/th?q=Robin+Weigert+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// Ghosted
// Sonic 3
const leemajdoub = "https://tse1.mm.bing.net/th?q=Lee+Majdoub+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const adrienbrody = "https://tse1.mm.bing.net/th?q=Adrien+Brody+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
// ==========================================================================
//  ACTORS STILL WAITING FOR A PHOTO
//  These names were used in the movie casts below but had no line here, which made
//  the WHOLE movies.js crash (so the Studio pages and the home page showed no movies).
//  Paste an image link between the quotes to show the actor photo.
//  Until then the cast card simply shows no photo.
// ==========================================================================
// Companion
const sophiethatcher        = "https://tse1.mm.bing.net/th?q=Sophie+Thatcher+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jackquaid             = "https://tse1.mm.bing.net/th?q=Jack+Quaid+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const harveyguillen         = "https://tse1.mm.bing.net/th?q=Harvey+Guillen+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const megansuri             = "https://tse1.mm.bing.net/th?q=Megan+Suri+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const rupertfriend          = "https://tse1.mm.bing.net/th?q=Rupert+Friend+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Don't Look Up

const robmorgan             = "https://tse1.mm.bing.net/th?q=Rob+Morgan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tylerperry            = "https://tse1.mm.bing.net/th?q=Tyler+Perry+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ronperlman            = "https://tse1.mm.bing.net/th?q=Ron+Perlman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const arianagrande          = "https://tse1.mm.bing.net/th?q=Ariana+Grande+singer+portrait&w=500&h=500&c=7&rs=1&p=0";
const scottmescudi          = "https://tse1.mm.bing.net/th?q=Kid+Cudi+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const melanielynskey        = "https://tse1.mm.bing.net/th?q=Melanie+Lynskey+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// Once Upon a Time in Hollywood
const emilehirsch      = "https://tse1.mm.bing.net/th?q=Emile+Hirsch+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const margaretqualley  = "https://tse1.mm.bing.net/th?q=Margaret+Qualley+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const timothyolyphant  = "https://tse1.mm.bing.net/th?q=Timothy+Olyphant+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const juliabutters     = "https://tse1.mm.bing.net/th?q=Julia+Butters+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const austinbutler     = "https://tse1.mm.bing.net/th?q=Austin+Butler+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const dakotafanning    = "https://tse1.mm.bing.net/th?q=Dakota+Fanning+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const brucedern        = "https://tse1.mm.bing.net/th?q=Bruce+Dern+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Intern
const reneruso         = "https://tse1.mm.bing.net/th?q=Rene+Russo+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const andersholm       = "https://tse1.mm.bing.net/th?q=Anders+Holm+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const adamdevine        = "https://tse1.mm.bing.net/th?q=Adam+DeVine+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const andrewrannells   = "https://tse1.mm.bing.net/th?q=Andrew+Rannells+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Perks of Being a Wallflower
const loganlerman      = "https://tse1.mm.bing.net/th?q=Logan+Lerman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ezramiller       = "https://tse1.mm.bing.net/th?q=Ezra+Miller+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const maewhitman       = "https://tse1.mm.bing.net/th?q=Mae+Whitman+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const katewalsh        = "https://tse1.mm.bing.net/th?q=Kate+Walsh+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const dylanmcdermott   = "https://tse1.mm.bing.net/th?q=Dylan+McDermott+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ninadobrev       = "https://tse1.mm.bing.net/th?q=Nina+Dobrev+actress+portrait&w=500&h=500&c=7&rs=1&p=0";


// Into the Wild

const marciagayharden       = "https://tse1.mm.bing.net/th?q=Marcia+Gay+Harden+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const jenamalone            = "https://tse1.mm.bing.net/th?q=Jena+Malone+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const catherinekeener       = "https://tse1.mm.bing.net/th?q=Catherine+Keener+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const vincevaughn           = "https://tse1.mm.bing.net/th?q=Vince+Vaughn+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const halholbrook           = "https://tse1.mm.bing.net/th?q=Hal+Holbrook+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// World War Z

const mireilleenos          = "https://tse1.mm.bing.net/th?q=Mireille+Enos+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const danielakertesz        = "https://tse1.mm.bing.net/th?q=Daniela+Kertesz+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jamesbadgedale        = "https://tse1.mm.bing.net/th?q=James+Badge+Dale+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const matthewfox            = "https://tse1.mm.bing.net/th?q=Matthew+Fox+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const davidmorse            = "https://tse1.mm.bing.net/th?q=David+Morse+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Tomorrow War

const yvonnestrahovski      = "https://tse1.mm.bing.net/th?q=Yvonne+Strahovski+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const bettygilpin           = "https://tse1.mm.bing.net/th?q=Betty+Gilpin+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const samrichardson         = "https://tse1.mm.bing.net/th?q=Sam+Richardson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const edwinhodge            = "https://tse1.mm.bing.net/th?q=Edwin+Hodge+actor+portrait&w=500&h=500&c=7&rs=1&p=0";


// Justice League

const jeremyirons           = "https://tse1.mm.bing.net/th?q=Jeremy+Irons+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ciaranhinds           = "https://tse1.mm.bing.net/th?q=Ciaran+Hinds+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Batman

const zoekravitz            = "https://tse1.mm.bing.net/th?q=Zoe+Kravitz+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const jeffreywright         = "https://tse1.mm.bing.net/th?q=Jeffrey+Wright+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const andyserkis            = "https://tse1.mm.bing.net/th?q=Andy+Serkis+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Batman Begins
const katieholmes           = "https://tse1.mm.bing.net/th?q=Katie+Holmes+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const tomwilkinson          = "https://tse1.mm.bing.net/th?q=Tom+Wilkinson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rutgerhauer           = "https://tse1.mm.bing.net/th?q=Rutger+Hauer+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const kenwatanabe           = "https://tse1.mm.bing.net/th?q=Ken+Watanabe+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const annalambe = "https://tse1.mm.bing.net/th?q=Anna+Lambe+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// Smile 2
const rosemariedewitt       = "https://tse1.mm.bing.net/th?q=Rosemarie+DeWitt+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const lukasgage             = "https://tse1.mm.bing.net/th?q=Lukas+Gage+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const dylangelula           = "https://tse1.mm.bing.net/th?q=Dylan+Gelula+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const raulcastillo          = "https://tse1.mm.bing.net/th?q=Raul+Castillo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Tron: Ares
const gretalee              = "https://tse1.mm.bing.net/th?q=Greta+Lee+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const evanpeters            = "https://tse1.mm.bing.net/th?q=Evan+Peters+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const hasanminhaj           = "https://tse1.mm.bing.net/th?q=Hasan+Minhaj+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jodieturnersmith      = "https://tse1.mm.bing.net/th?q=Jodie+Turner-Smith+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const gilliananderson       = "https://tse1.mm.bing.net/th?q=Gillian+Anderson+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jeffbridges           = "https://tse1.mm.bing.net/th?q=Jeff+Bridges+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
// The Pursuit of Happyness
// The Running Man
const leepace               = "https://tse1.mm.bing.net/th?q=Lee+Pace+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const williamhmacy          = "https://tse1.mm.bing.net/th?q=William+H+Macy+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const emiliajones           = "https://tse1.mm.bing.net/th?q=Emilia+Jones+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jaymelawson           = "https://tse1.mm.bing.net/th?q=Jayme+Lawson+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jadensmith            = "https://tse1.mm.bing.net/th?q=Jaden+Smith+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const thandiwenewton        = "https://tse1.mm.bing.net/th?q=Thandiwe+Newton+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jameskaren            = "https://tse1.mm.bing.net/th?q=James+Karen+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Gran Turismo
const archiemadekwe         = "https://tse1.mm.bing.net/th?q=Archie+Madekwe+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const darrenbarnet          = "https://tse1.mm.bing.net/th?q=Darren+Barnet+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const gerihalliwell         = "https://tse1.mm.bing.net/th?q=Geri+Halliwell+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const takehirohira          = "https://tse1.mm.bing.net/th?q=Takehiro+Hira+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Thir13en Ghosts
const embethdavidtz         = "https://tse1.mm.bing.net/th?q=Embeth+Davidtz+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const matthewlilliard       = "https://tse1.mm.bing.net/th?q=Matthew+Lillard+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const shannonelizabeth      = "https://tse1.mm.bing.net/th?q=Shannon+Elizabeth+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const fmurrayabraham        = "https://tse1.mm.bing.net/th?q=F+Murray+Abraham+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rahdigga              = "https://tse1.mm.bing.net/th?q=Rah+Digga+rapper+portrait&w=500&h=500&c=7&rs=1&p=0";
const jrbourne              = "https://tse1.mm.bing.net/th?q=JR+Bourne+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const alecroberts           = "https://tse1.mm.bing.net/th?q=Alec+Roberts+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Dune
const rebeccaferguson       = "https://tse1.mm.bing.net/th?q=Rebecca+Ferguson+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const stellanskarsgard      = "https://tse1.mm.bing.net/th?q=Stellan+Skarsgard+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const charlotterampling     = "https://tse1.mm.bing.net/th?q=Charlotte+Rampling+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const sharonduncanbrewster  = "https://tse1.mm.bing.net/th?q=Sharon+Duncan-Brewster+actress+portrait&w=500&h=500&c=7&rs=1&p=0";


// Dune: Part Two
const christopherwalken     = "https://tse1.mm.bing.net/th?q=Christopher+Walken+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const leaseydoux            = "https://tse1.mm.bing.net/th?q=Lea+Seydoux+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const souheilayacoub        = "https://tse1.mm.bing.net/th?q=Souheila+Yacoub+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Ready Player One
const tyesheridan           = "https://tse1.mm.bing.net/th?q=Tye+Sheridan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const oliviacooke           = "https://tse1.mm.bing.net/th?q=Olivia+Cooke+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const benmendelsohn         = "https://tse1.mm.bing.net/th?q=Ben+Mendelsohn+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const lenawaithe            = "https://tse1.mm.bing.net/th?q=Lena+Waithe+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const simonpegg             = "https://tse1.mm.bing.net/th?q=Simon+Pegg+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const markrylance           = "https://tse1.mm.bing.net/th?q=Mark+Rylance+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const winmorisaki           = "https://tse1.mm.bing.net/th?q=Win+Morisaki+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const philipzhao            = "https://tse1.mm.bing.net/th?q=Philip+Zhao+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const monekamishiraishi     = "https://tse1.mm.bing.net/th?q=Mone+Kamishiraishi+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const ryonarita             = "https://tse1.mm.bing.net/th?q=Ryo+Narita+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const aoiyuki               = "https://tse1.mm.bing.net/th?q=Aoi+Yuki+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const nobunagashimazaki     = "https://tse1.mm.bing.net/th?q=Nobunaga+Shimazaki+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const masaminagasawa        = "https://tse1.mm.bing.net/th?q=Masaaki+Nagasawa+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const etsukoichihara        = "https://tse1.mm.bing.net/th?q=Etsuko+Ichihara+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Manchester by the Sea

const michellewilliams      = "https://tse1.mm.bing.net/th?q=Michelle+Williams+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const lucashedges           = "https://tse1.mm.bing.net/th?q=Lucas+Hedges+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const gretchenmol           = "https://tse1.mm.bing.net/th?q=Gretchen+Mol+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Gray Man

const billybobthornton      = "https://tse1.mm.bing.net/th?q=Billy+Bob+Thornton+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jessicahenwick        = "https://tse1.mm.bing.net/th?q=Jessica+Henwick+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const wagnermoura           = "https://tse1.mm.bing.net/th?q=Wagner+Moura+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const dhanush               = "https://tse1.mm.bing.net/th?q=Dhanush+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const alfrewoodard          = "https://tse1.mm.bing.net/th?q=Alfre+Woodard+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Tenet
const johndavidwashington   = "https://tse1.mm.bing.net/th?q=John+David+Washington+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const elizabethdebicki      = "https://tse1.mm.bing.net/th?q=Elizabeth+Debicki+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const dimplekapadia         = "https://tse1.mm.bing.net/th?q=Dimple+Kapadia+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const himeshpatel           = "https://tse1.mm.bing.net/th?q=Himesh+Patel+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const clemencepoesy         = "https://tse1.mm.bing.net/th?q=Cl%C3%A9mence+Po%C3%A9sy+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// The Odyssey

const samanthamorton        = "https://tse1.mm.bing.net/th?q=Samantha+Morton+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Sinners
const michaelbjordan          = "https://tse1.mm.bing.net/th?q=Michael+B+Jordan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const haileesteinfeld         = "https://tse1.mm.bing.net/th?q=Hailee+Steinfeld+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const milescaton              = "https://tse1.mm.bing.net/th?q=Miles+Caton+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jackoconnell            = "https://tse1.mm.bing.net/th?q=Jack+OConnell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const wunmimosaku             = "https://tse1.mm.bing.net/th?q=Wunmi+Mosaku+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const delroylindo             = "https://tse1.mm.bing.net/th?q=Delroy+Lindo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const omarmiller              = "https://tse1.mm.bing.net/th?q=Omar+Miller+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Zodiac

const anthonyedwards          = "https://tse1.mm.bing.net/th?q=Anthony+Edwards+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const briancox                = "https://tse1.mm.bing.net/th?q=Brian+Cox+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const chloesevigny            = "https://tse1.mm.bing.net/th?q=Chloe+Sevigny+actress+portrait&w=500&h=500&c=7&rs=1&p=0";


// Under Paris
const berenicebejo            = "https://tse1.mm.bing.net/th?q=Berenice+Bejo+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const nassimlyes              = "https://tse1.mm.bing.net/th?q=Nassim+Lyes+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const lealeviant              = "https://tse1.mm.bing.net/th?q=Lea+Leviant+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const annemarivin             = "https://tse1.mm.bing.net/th?q=Anne+Marivin+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// Salt

const lievschreiber           = "https://tse1.mm.bing.net/th?q=Liev+Schreiber+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const chiwetelejiofor         = "https://tse1.mm.bing.net/th?q=Chiwetel+Ejiofor+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const danielolbrychski        = "https://tse1.mm.bing.net/th?q=Daniel+Olbrychski+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const augustdiehl             = "https://tse1.mm.bing.net/th?q=August+Diehl+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Mad Max: Fury Road

const hughkeaysbyrne          = "https://tse1.mm.bing.net/th?q=Hugh+Keays-Byrne+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rosiehuntingtonwhiteley = "https://tse1.mm.bing.net/th?q=Rosie+Huntington-Whiteley+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const rileykeough             = "https://tse1.mm.bing.net/th?q=Riley+Keough+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const abbeylee                = "https://tse1.mm.bing.net/th?q=Abbey+Lee+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const courtneyeaton           = "https://tse1.mm.bing.net/th?q=Courtney+Eaton+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Shutter Island

const benkingsley             = "https://tse1.mm.bing.net/th?q=Ben+Kingsley+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const maxvonsydow             = "https://tse1.mm.bing.net/th?q=Max+von+Sydow+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const patriciaclarkson        = "https://tse1.mm.bing.net/th?q=Patricia+Clarkson+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jackieearlehaley        = "https://tse1.mm.bing.net/th?q=Jackie+Earle+Haley+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tedlevine               = "https://tse1.mm.bing.net/th?q=Ted+Levine+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const eliaskoteas             = "https://tse1.mm.bing.net/th?q=Elias+Koteas+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Boy and the Heron
const lucapadovan             = "https://tse1.mm.bing.net/th?q=Luca+Padovan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const gemmachan               = "https://tse1.mm.bing.net/th?q=Gemma+Chan+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const karenfukuhara           = "https://tse1.mm.bing.net/th?q=Karen+Fukuhara+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const markhamill              = "https://tse1.mm.bing.net/th?q=Mark+Hamill+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Princess v 
const billycrudup             = "https://tse1.mm.bing.net/th?q=Billy+Crudup+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const clairedanes             = "https://tse1.mm.bing.net/th?q=Claire+Danes+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const minniedriver            = "https://tse1.mm.bing.net/th?q=Minnie+Driver+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jadapinkettsmith        = "https://tse1.mm.bing.net/th?q=Jada+Pinkett+Smith+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const keithdavid              = "https://tse1.mm.bing.net/th?q=Keith+David+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Children of the Sea
const manaashida              = "https://tse1.mm.bing.net/th?q=Mana+Ashida+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const hiiroishibashi          = "https://tse1.mm.bing.net/th?q=Hiiro+Ishibashi+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const seishuuragami           = "https://tse1.mm.bing.net/th?q=Seishu+Uragami+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const goroinagaki             = "https://tse1.mm.bing.net/th?q=Goro+Inagaki+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const yuaoi                   = "https://tse1.mm.bing.net/th?q=Yu+Aoi+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Weathering with You
const kotarodaigo             = "https://tse1.mm.bing.net/th?q=Kota+Daigo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const nanamori                = "https://tse1.mm.bing.net/th?q=Nana+Mori+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const shunoguri               = "https://tse1.mm.bing.net/th?q=Shun+Oguri+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sakurakiryu             = "https://tse1.mm.bing.net/th?q=Kyu+Saku+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const tsubasahonda            = "https://tse1.mm.bing.net/th?q=Tsubasa+Honda+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const chiekobaisho            = "https://tse1.mm.bing.net/th?q=Chieko+Baisho+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const seihiraizumi            = "https://tse1.mm.bing.net/th?q=Sei+Hiraizumi+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Change-Up
const jasonbateman            = "https://tse1.mm.bing.net/th?q=Jason+Bateman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const lesliemann              = "https://tse1.mm.bing.net/th?q=Leslie+Mann+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

const alanarkin               = "https://tse1.mm.bing.net/th?q=Alan+Arkin+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Ready or Not
const samaraweaving           = "https://tse1.mm.bing.net/th?q=Samara+Weaving+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const adambrody               = "https://tse1.mm.bing.net/th?q=Adam+Brody+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const markobrien              = "https://tse1.mm.bing.net/th?q=Mark+OBrien+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const henryczerny              = "https://tse1.mm.bing.net/th?q=Henry+Czerny+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const andiemacdowell          = "https://tse1.mm.bing.net/th?q=Andie+MacDowell+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const nickyguadagni           = "https://tse1.mm.bing.net/th?q=Nicky+Guadagni+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const melaniescrofano          = "https://tse1.mm.bing.net/th?q=Melanie+Scrofano+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const elyselevesque           = "https://tse1.mm.bing.net/th?q=Elyse+Levesque+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Dead Poets Society

const robertseanleonard       = "https://tse1.mm.bing.net/th?q=Robert+Sean+Leonard+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

const joshcharles             = "https://tse1.mm.bing.net/th?q=Josh+Charles+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const galehansen              = "https://tse1.mm.bing.net/th?q=Gale+Hansen+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const dylankussman            = "https://tse1.mm.bing.net/th?q=Dylan+Kussman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const normanlloyd             = "https://tse1.mm.bing.net/th?q=Norman+Lloyd+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const kurtwoodsmith           = "https://tse1.mm.bing.net/th?q=Kurtwood+Smith+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rumihiiragi = "https://tse1.mm.bing.net/th?q=Rumi+Hiiragi+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const miyuirino = "https://tse1.mm.bing.net/th?q=Miyu+Irino+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const nanokahara = "https://tse1.mm.bing.net/th?q=Nanoka+Hara+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const hokutomatsumura = "https://tse1.mm.bing.net/th?q=Hokuto+Matsumura+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const natsukihanae = "https://tse1.mm.bing.net/th?q=Natsuki+Hanae+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const akarikito = "https://tse1.mm.bing.net/th?q=Akari+Kito+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const hiroshimono = "https://tse1.mm.bing.net/th?q=Hiro+Shimono+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const yoshitsugumatsuoka = "https://tse1.mm.bing.net/th?q=Yoshitsugu+Matsuoka+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Garden of Words
const kanahanazawa            = "https://tse1.mm.bing.net/th?q=Kana+Hanazawa+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const fumihirano              = "https://tse1.mm.bing.net/th?q=Fumi+Hirano+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
// Drifting Home
const mutsumitamura           = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl5xw6ErC1_R2Eydz2m9VTV1U11NzlqU1aB-Slhv16KA&s=10";
const asamiseto               = "https://www.crank-in.net/img/db/232085065105568_1200.jpg";
const ayumumurase             = "https://livedoor.blogimg.jp/gorizawa77/imgs/6/5/65b53c7c.png";
const daikiyamashita          = "https://newscast.jp/attachments/tvJn6uTn53DgrAWP8HDw.png";
const yumikokobayashi         = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXK4ztod1ttwHf7Y21_vZCKTD1YqfQxXAMMWZNjEh3YA&s=10";
const inoriminase             = "https://ogre.natalie.mu/media/pp/static/music/minaseinori/photo02.jpg";

// Nightcrawler
const reneerusso              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqzZbMAyLLBtFMzGXip9Wrfk6NkNPc26klqaZl7-y9hyDnX3JULRNx6ETUGziySfZIDRKqakZEWHbgJtm0bJeVRuQbRJZghYX67B0e71qZMg&s=10";
const rizahmed                = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTus3QWw-9AypKl393It-mSOTENdGPAkbBacZhyYzMEow&s=10";
const billpaxton              = "https://cdn.arageek.com/magazine/2018/05/primary_Bill-Paxton-2017.jpg";
const anncusack               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ_4stGbMMgHYT1qYwLkVZneOEvAwnqMl0k-s9Fqs8MA&s=10";
const kevinrahm               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrwJipfbZycs_iMy0XyNUgyKvMO2BpgaabqAJDrYG0Hw&s=10";
const michaelhyatt            = "https://www.tvinsider.com/wp-content/uploads/2023/01/snowfall-tca-michael-hyatt-scaled.jpg";

// Look Back
const yuumikawai              = "https://image.cine21.com/resize/cine21/movie/2026/0106/15_19_56__695ca98cc1849%5BW680-%5D.jpg";
const mizukiyoshida           = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7vLcKizYEvkopsS4uTmTO_UQaOm7baEx4UBsGvIN_7Nvt16e054HBIEVIHuPZAd-07yoLTbzAn2cr6RoLsOzyO12qjSImrXj7BUmvEknK&s=10";
const yoichirosaito           = "https://www.ycam.jp/asset/image/profile/yoichiro-saito.jpg";
// A Whisker Away
const miraishida              = "https://tse1.mm.bing.net/th?q=Mira+Shida+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const koichiyamadera          = "https://tse1.mm.bing.net/th?q=Koichi+Yamadera+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
// Jailer 2
const rajinikanth             = "https://tse1.mm.bing.net/th?q=Rajinikanth+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const mohanlal                = "https://tse1.mm.bing.net/th?q=Mohanlal+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const shivarajkumar           = "https://tse1.mm.bing.net/th?q=Shiva+Rajkumar+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ramyakrishnan           = "https://tse1.mm.bing.net/th?q=Ramya+Krishnan+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const yogibabu                = "https://tse1.mm.bing.net/th?q=Yogi+Babu+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sjsuryah                = "https://tse1.mm.bing.net/th?q=SJ+Suryah+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const vidyabalan              = "https://tse1.mm.bing.net/th?q=Vidya+Balan+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const mithunchakraborty       = "https://tse1.mm.bing.net/th?q=Mithun+Chakraborty+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Obsession
const michaeljohnston         = "https://tse1.mm.bing.net/th?q=Michael+Johnston+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const indenavarrette          = "https://tse1.mm.bing.net/th?q=Inde+Navarrette+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const coopertomlinson         = "https://tse1.mm.bing.net/th?q=Cooper+Tomlinson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const meganlawless            = "https://tse1.mm.bing.net/th?q=Megan+Lawless+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Whiplash
const melissabenoist          = "https://tse1.mm.bing.net/th?q=Melissa+Benoist+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const paulreiser              = "https://tse1.mm.bing.net/th?q=Paul+Reiser+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const austinstowell           = "https://tse1.mm.bing.net/th?q=Austin+Stowell+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Suzume

const erifukatsu              = "https://tse1.mm.bing.net/th?q=Eri+Fukatsu+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const shotasometani           = "https://tse1.mm.bing.net/th?q=Shota+Sometani+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const sairiito                = "https://tse1.mm.bing.net/th?q=Sairi+Ito+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const kotonehanase            = "https://tse1.mm.bing.net/th?q=Kotone+Hanase+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Fury
const shialabeouf             = "https://tse1.mm.bing.net/th?q=Shia+LaBeouf+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const michaelpena             = "https://tse1.mm.bing.net/th?q=Michael+Pena+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jasonisaacs             = "https://tse1.mm.bing.net/th?q=Jason+Isaacs+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const scotteastwood           = "https://tse1.mm.bing.net/th?q=Scott+Eastwood+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Alita: Battle Angel
const rosasalazar             = "https://tse1.mm.bing.net/th?q=Rosa+Salazar+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const christophwaltz          = "https://tse1.mm.bing.net/th?q=Christoph+Waltz+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const mahershalaali           = "https://tse1.mm.bing.net/th?q=Mahershala+Ali+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const keeanjohnson            = "https://tse1.mm.bing.net/th?q=Keean+Johnson+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Moneyball
const philipseymourhoffman    = "https://tse1.mm.bing.net/th?q=Philip+Seymour+Hoffman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const kerrisdorsey            = "https://tse1.mm.bing.net/th?q=Kerris+Dorsey+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Nobody
const bobodenkirk             = "https://tse1.mm.bing.net/th?q=Bob+Odenkirk+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const connienielsen           = "https://tse1.mm.bing.net/th?q=Connie+Nielsen+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const alekseiserebryakov      = "https://tse1.mm.bing.net/th?q=Alexey+Serebryakov+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rza                     = "https://tse1.mm.bing.net/th?q=RZA+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const christopherlloyd        = "https://tse1.mm.bing.net/th?q=Christopher+Lloyd+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const gagemunroe              = "https://tse1.mm.bing.net/th?q=Gage+Munroe+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Greatest Showman
const kealasettle             = "https://tse1.mm.bing.net/th?q=Keala+Settle+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const yahyaabdulmateen        = "https://tse1.mm.bing.net/th?q=Yahya+Abdul+Mateen+II+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const samhumphrey             = "https://tse1.mm.bing.net/th?q=Sam+Humphrey+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Nobody 2
const sharonstone             = "https://tse1.mm.bing.net/th?q=Sharon+Stone+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const johnortiz               = "https://tse1.mm.bing.net/th?q=John+Ortiz+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const colinhanks              = "https://tse1.mm.bing.net/th?q=Colin+Hanks+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const colinsalmon             = "https://tse1.mm.bing.net/th?q=Colin+Salmon+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
/* ---------- anime voice-actor photos ---------- */
const saorihayami             = "https://tse1.mm.bing.net/th?q=Saori+Hayami+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const kenshoono               = "https://tse1.mm.bing.net/th?q=Kensho+Ono+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const yuiishikawa             = "https://tse1.mm.bing.net/th?q=Yui+Ishikawa+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const megumihan               = "https://tse1.mm.bing.net/th?q=Megumi+Han+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const yukikaneko              = "https://tse1.mm.bing.net/th?q=Yuki+Kaneko+voice+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const toshiyukitoyonaga       = "https://tse1.mm.bing.net/th?q=Toshiyuki+Toyonaga+voice+actor+portrait&w=500&h=500&c=7&rs=1&p=0";


// Supergirl
const millyalcock             = "https://tse1.mm.bing.net/th?q=Milly+Alcock+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const matthiasschoenaerts     = "https://tse1.mm.bing.net/th?q=Matthias+Schoenaerts+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const everidley               = "https://tse1.mm.bing.net/th?q=Eve+Ridley+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const davidkrumholtz          = "https://tse1.mm.bing.net/th?q=David+Krumholtz+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const emilybeecham            = "https://tse1.mm.bing.net/th?q=Emily+Beecham+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Wolf Man
const christopherabbott       = "https://tse1.mm.bing.net/th?q=Christopher+Abbott+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const juliagarner             = "https://tse1.mm.bing.net/th?q=Julia+Garner+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const matildafirth            = "https://tse1.mm.bing.net/th?q=Matilda+Firth+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const samjaeger               = "https://tse1.mm.bing.net/th?q=Sam+Jaeger+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const benedicthardie          = "https://tse1.mm.bing.net/th?q=Benedict+Hardie+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const simonbaker     = "";   // Simon Baker
const robintunney    = "";   // Robin Tunney
const timkang        = "";   // Tim Kang
const owainyeoman    = "";   // Owain Yeoman
const amandarighetti = ""; 

// Crime 101
const barrykeoghan            = "https://tse1.mm.bing.net/th?q=Barry+Keoghan+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const nicknolte               = "https://tse1.mm.bing.net/th?q=Nick+Nolte+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const coreyhawkins            = "https://tse1.mm.bing.net/th?q=Corey+Hawkins+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Birds of Prey
const maryelizabethwinstead   = "https://tse1.mm.bing.net/th?q=Mary+Elizabeth+Winstead+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jurneesmollett          = "https://tse1.mm.bing.net/th?q=Jurnee+Smollett+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const rosieperez              = "https://tse1.mm.bing.net/th?q=Rosie+Perez+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const chrismessina            = "https://tse1.mm.bing.net/th?q=Chris+Messina+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const ellajaybasco            = "https://tse1.mm.bing.net/th?q=Ella+Jay+Basco+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const aliwong                 = "https://tse1.mm.bing.net/th?q=Ali+Wong+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const ewanmcgregor            = "https://tse1.mm.bing.net/th?q=Ewan+McGregor+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Venom: The Last Dance
const junotemple              = "https://tse1.mm.bing.net/th?q=Juno+Temple+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const rhysifans               = "https://tse1.mm.bing.net/th?q=Rhys+Ifans+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const stephengraham           = "https://tse1.mm.bing.net/th?q=Stephen+Graham+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const peggylu                 = "https://tse1.mm.bing.net/th?q=Peggy+Lu+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// Charlie's Angels
const ellabalinska            = "https://tse1.mm.bing.net/th?q=Ella+Balinska+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const samclaflin              = "https://tse1.mm.bing.net/th?q=Sam+Claflin+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const noahcentineo            = "https://tse1.mm.bing.net/th?q=Noah+Centineo+actor+portrait&w=500&h=500&c=7&rs=1&p=0";

// Evil Dead (2013)
const janelevy                = "https://tse1.mm.bing.net/th?q=Jane+Levy+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const shilohfernandez         = "https://tse1.mm.bing.net/th?q=Shiloh+Fernandez+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const loutaylorpucci          = "https://tse1.mm.bing.net/th?q=Lou+Taylor+Pucci+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const jessicalucas            = "https://tse1.mm.bing.net/th?q=Jessica+Lucas+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const elizabethblackmore      = "https://tse1.mm.bing.net/th?q=Elizabeth+Blackmore+actress+portrait&w=500&h=500&c=7&rs=1&p=0";

// The Hunger Games: The Ballad of Songbirds & Snakes
const tomblyth                = "https://tse1.mm.bing.net/th?q=Tom+Blyth+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const rachelzegler            = "https://tse1.mm.bing.net/th?q=Rachel+Zegler+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const hunterschafer           = "https://tse1.mm.bing.net/th?q=Hunter+Schafer+actress+portrait&w=500&h=500&c=7&rs=1&p=0";
const jasonschwartzman        = "https://tse1.mm.bing.net/th?q=Jason+Schwartzman+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const peterdinklage           = "https://tse1.mm.bing.net/th?q=Peter+Dinklage+actor+portrait&w=500&h=500&c=7&rs=1&p=0";
const joshandresrivera        = "https://tse1.mm.bing.net/th?q=Josh+Andres+Rivera+actor+portrait&w=500&h=500&c=7&rs=1&p=0";




// Clayface
const tomrhysharries          = "https://ntvb.tmsimg.com/assets/assets/790509_v9_bb.jpg";
const naomiackie              = "https://static.filmin.es/images/es/actor/24640/3/card_4_3.webp";
const eddiemarsan             = "https://i.guim.co.uk/img/media/3672c4b2e49e4e24148ec4bd51acc0d096fed52b/129_503_5811_3483/master/5811.jpg?auto=format&fit=crop&height=1200&quality=85&s=94bc9dd967c13acd56bedf28287ad12c&width=1200";
const daviddencik             = "https://images.aftonbladet-cdn.se/v2/images/797a7a51-2af2-424a-a07a-111ff0929dfd?fit=crop&format=auto&h=1264&q=50&s=130ce24d93fefb351f400c2c71c128349cf2b803&w=1900";
const joanaribeiro            = "https://ilarge.lisimg.com/image/19307268/971full-joana-ribeiro.jpg";


// Kiki's Delivery Service
const minamitakayama          = "https://is1-ssl.mzstatic.com/image/thumb/bXEjvEnJwV61kLVz1Erm5Q/1200x675mf.jpg";
const reisakuma               = "https://img2.animatetimes.com/2022/04/407a24f18ece5c0d41ae95a8325b110f66cc28774b63b7_89237064_37cb56046f23493e87841bd7f0e7dc652db958a0.jpg";
const kappeiyamaguchi         = "https://bucchigiri.jp/assets/img/cast/cast_7.jpg";
const keikotoda               = "https://img2.animatetimes.com/2021/06/60dab02b3957c_f6c09ea074d6c02b930c027b49e2cffd.jpg";
const miekonobusawa           = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT4SJWvChh_OmqAuiVTw5mN0bvZNga48WXFR2BjQoCfA&s=10";
const harukokato              = "https://stat.ameba.jp/user_images/20210408/15/irusutyuu/2b/5f/j/o0480047914923173417.jpg";

// 5 Centimeters per Second
const kenjimizuhashi          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlRmi0anHpEy5K2cU-Zwx1ZUYIHmubATvb19XgxRGpyNR8wGWX5kV7zwhwLHDbVuy2ihVLKVsAYAbE0J3pfptGC6mFDM5OQSvBmiMKPO_kqw&s=10";
const yoshimikondo            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR9Jl48zh0oyBkj665W5ca3lRV3mJJDQhAnMJbNEQYGQ&s=10";
const satomihanamura          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEWuaGVrBXoDa7jh-id37IhHFNRJjQ1-G3HCLFdylP0hIlJh8frQXuZieFlNee82CBPgPpvgElmwVov25D_LC-644_54UUybFvKrPVPzZ1&s=10";
const ayakaonoue              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7pv6Yz8WiRndpvIyk-Fhk_1KTuhvrOPE9kKe3NhuKLA&s=10";

// Grave of the Fireflies
const tsutomutatsumi          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK3FLdAgSc7BcMvcAhikG0YbbaiK-GVshLra4sB-VAaA&s=10";
const ayanoshiraishi          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC3bC3d41P06n3tgdLMXQx7PoUT4o5YaX6xWtZEIKi9Q&s=10";
const yoshikoshinohara        = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3DaUbEvmLLI_8qaK6ZOSkUqfgvOZT-Jk-RlXUKSKb-uUzAvFRd6AwuzbgZeU0R9D9Dtzj65LcleCtYcQxPewl0-rE32kTRiQf3AzFPgOI&s=10";
const akemiyamaguchi          = "https://www.animenewsnetwork.com/images/encyc/P1704-1935687556.1579304496.jpg";

// The Tunnel to Summer, the Exit of Goodbyes
const ojisuzuka               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR45Yxy9Ry5iG8gK3gv-6YLeoMk9gKgj8qivz4qwWgy8A&s=10";
const marieiitoyo             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9KdcFS54VRtK4lvEMwFCnKwY_tsZndF_NclntiGrwGA&s=10";
const tasukuhatanaka          = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHulco7HMRna9_N9PWAbCt30QnAxJvRj4PzUuoPGvCSw&s=10";
const arisakomiya             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX29VTtlE0DHcCERr1O7stC2Y52zqzJDm_M-QHJ3T8xw&s=10";
const harukaterui             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs19RY37k2g6CjIn8vpT2s7RRbeqdouSMT_HP7DqgReg&s=10";
const rikiyakoyama            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7XQ4F-LJC2BjfAqQFe4ZOrmKsrQ99EG24h7PKj8B26Q&s=10";
const seirankobayashi         = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIns8KP1O31_gfqVfP1dtHgovaKzs31VLh6AnYTCfnrg&s";

// The Girl Who Leapt Through Time
const riisanaka               = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaG31_-xjD0iMdXU_gy4XwPkplWA8zGGDkrl9dNcQtjaa6jJYTW8VRqjINGuCW5EtPTkoRYJ_fdy9do8t20XLZ6psPuJM_W_HHyNZV5PeDrQ&s=10";
const takuyaishida            = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW2cwVzNPk9rFU5q4LLO9QCUlu01w-FEkduQxdAuU7WQ&s";
const mitsutakaitakura        = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvU__FUjDbErHHwwRd6e96mUxtED1RFjIY6rXEQS-RlYZ82NAEDVntXATKabaXR66ERSyO2VgdjyUZRmx09u1gsimh6WM_iYLw5ZZv0tFk&s=10";
const ayamikakiya             = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZat9P_6-nFRM7NcUbBujiJKlIn1ekNddS8SKTfy0h_ope8djO43MhocekM3ctwAmaOg8Nkt9tWrJ_KasHH4u2RzZVg8b38JKarC9QISC9&s=10";
const sachiehara              = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5fiSLXbpztTDgmgxFIyD2X0WFWUKARBoM-Pe5lpXrJQ&s=10";












const movies = {


  
  oppenheimer: {
    title: "Oppenheimer",
    director: "Christopher Nolan",
    genres: ["Biography", "Drama", "History"],
    pills: ["2023", "3H 00M", "IMDb 8.4", "R"],
    overview:
      "At the height of World War II, theoretical physicist J. Robert Oppenheimer is chosen to lead a secret laboratory in Los Alamos. His work changes warfare forever—and leaves him confronting the political and moral fallout of the world he helped create.",
    language: "Dual Audio (English, Hindi)",
    caution: "Dual Audio is available when you download the movie",
    watchLink: "https://drive.google.com/file/d/1SDW6xxsL41duRl7l6hnDzppFAg9rA934/view?usp=sharing",

   
    
    accent: "230, 116, 50",

    hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794643235/Oppenheimer2_qywgz5.jpg",
    poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794643410/poster_opennheimer_ueogkt.jpg",

    
    trailers: [
      {
        id: "uYPbbksJxIg",
        alt: "Official Trailer",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnEUzeFWNcQE5e5OLLtLdl-BP3CoTh6LFtGv-AQ7bmMA&s=10.jpg"
      },
      {
        id: "bK6ldnjE3Y0",
        alt: "Trailer Clip 2",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROqvoArWzEa58Fjx05MNmIGakdn3EvUqCYNecNKe74Gg&s=10"
      },
      {
        id: "tK0IDmSYYGk",
        alt: "Trailer Clip 3",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgRZyw5TKYI2-qHC4fyTFga3czfon76EVJ7g2oIANcvA&s=10"
      }
    ],

    cast: [
      {
        name: "Cillian Murphy",
        role: "J. Robert Oppenheimer",
        img: cillianmurphy
      },
      {
        name: "Robert Downey Jr.",
        role: "Lewis Strauss",
        img: robertdowneyjr
      },
      {
        name: "Florence Pugh",
        role: "Jean Tatlock",
        img: florencepugh
      },
      {
        name: "Matt Damon",
        role: "Leslie Groves",
        img: mattdamon
      },
      {
        name: "Emily Blunt",
        role: "Kitty Oppenheimer",
        img: emilyblunt
      },
      {
        name: "Kenneth Branagh",
        role: "Niels Bohr",
        img: kennethbranagh
      },
      {
        name: "Benny Safdie",
        role: "Edward Teller",
        img: bennysafdie
      }
    ]
  },



  
wonderwoman: {
    title: "Wonder Woman",
    director: "Patty Jenkins",
    genres: ["Action", "Drama", "War"],
    pills: ["2017", "2H 21M", "IMDb 7.4", "PG-13"],
    overview:
      "Princess Diana of an all-female Amazonian race rescues US pilot Steve. Upon learning of a war, she ventures into the world of men to stop Ares, the god of war, from destroying mankind.",
    language: "Dual Audio (English, Hindi)",
    caution: "Dual Audio is available when you download the movie",
    watchLink: "https://drive.google.com/file/d/1k61MiQuODFGOVtbIOj2fiYZZR-GbfHxK/view?usp=sharing",

    
 accent: "173, 27, 27",
theme: {
  buttonColor: "#116ecb",
  buttonGlow: "#2f708f",
  lineColor: "#ffffff",
  backHover: "#AF483A",
  castHover: "#ffffff",
  cardHover: "#ffffff",
  playHover: "#AF483A",
  cautionColor: "#d97b6c",
  textColor: "#ffffff",
  castRoleColor: "#ffffff",
  titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
  titleLayout: "half",
  heroOverlay: "linear-gradient(to top, rgba(42, 73, 102, 0.92) 0%, rgba(175, 72, 58, 0.3) 40%, transparent 65%)",
  infoBackground: "linear-gradient(360deg, #AD1B1B 20%, #CD9B3D 80%)",
  castBackground: "linear-gradient(360deg, #AD1B1B 20%, #CD9B3D 80%)",
  reviewsBackground: "linear-gradient(360deg, #AD1B1B 20%, #CD9B3D 80%)",
  reviewCards: "light"
},
    hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1793453223/wonder_woman_iailjg.jpg",
    poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594791/wonder_woman_poster_et0m2g.jpg",

    trailers: [
      {
        id: "1Q8fG0TtVAY",
        alt: "Official Trailer",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREfqNqNddxIDhtmDyupUS5APV-e_Vg1MHFsoMm3mwqpw&s=10"
      },
      {
        id: "sfM7_JLk-84",
        alt: "Trailer Clip 2",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5PAP_CvuRRrwMMTKJ79xSFuJLw08j9j1efzT48trpyA&s=10"
      },
      {
        id: "pJCgeOAKXyg",
        alt: "Trailer Clip 3",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_ttkdloFAteHEDMBsOlzUBu5tKparUPxpsmXnqoafEA&s=10"
      }
    ],

    cast: [
      {
        name: "Gal Gadot",
        role: "Wonder Woman",
        img: galgadot
      },
      {
        name: "Chris pine",
        role: "steve trevor",
        img: chrispine
      },
      {
        name: "Connie Neilsen",
        role: "Hippolyta",
        img: connieneilsen
      },
      {
        name: "Robin Wright",
        role: "Antiope",
        img: robinwright
      },
      {
        name: "Elena Anaya",
        role: "Dr. Maru",
        img: elenaanaya
      },
      {
        name: "Danny Huston",
        role: "Erich Ludendorff",
        img: dannyhuston
      },
   
    ]
  },



  aladdin: {
  title: "Aladdin",
  director: "Guy Ritchie",            
  genres: ["Adventure", "Fantasy", "Musical"],
  pills: ["2019", "2H 8M", "PG"],       
  overview:
    "A kind-hearted street thief named Aladdin finds a magic lamp and, with the help of a wisecracking Genie, sets out to win the heart of Princess Jasmine while stopping the scheming Jafar.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1m3L2jfHGs5ROfNYsYN3h_tc3tDZ9rEGh/view?usp=sharing",

  accent: "200, 32, 47",
  theme: {
    buttonColor: "#d91e26",
    buttonGlow: "#d91e26",
    lineColor: "#ffc82e",
    backHover: "#c8202f",
    castHover: "#ffc82e",
    cardHover: "#ffc82e",
    playHover: "#d91e26",
    cautionColor: "#ffd25a",
    textColor: "#ffffff",
    castRoleColor: "#e0bd68",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    titleLayout: "center",
    heroOverlay: "linear-gradient(to top, rgba(26, 5, 8, 0.88) 0%, rgba(26, 5, 8, 0.3) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 50% 125%, #b3122a 0%, #5a0d18 48%, #1a0508 100%)",
    castBackground: "linear-gradient(180deg, #1a0508 0%, #5a0d18 100%)",
    reviewsBackground: "linear-gradient(180deg, #2a0710 0%, #6b0f1a 65%, #a3162a 100%)",
    reviewCards: "light"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578124/aladdin_xayjx2.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578134/aladdin_poster_z8wipp.jpg",

  trailers: [
    {
      id: "-G5XI61Y9ms",
      alt: "Official Trailer",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREd_c8NE3KMqZUrb6NQ6lDaURP3MRz49uYdBQXLJ_3XQ&s=10"
    },
    {
      id: "eitDnP0_83k",
      alt: "Teaser Trailer",
      thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJINgvnaeidc3mDmCdrBhYYvOdbxKSC4CQtWPvPEm3iA&s=10"
    }
  ],


  cast: [
    { name: "Mena Massoud",    role: "Aladdin",       img: menamassoud },
    { name: "Naomi Scott",     role: "Jasmine",       img: naomiscott },
    { name: "Will Smith",      role: "Genie",         img: willsmith },
    { name: "Marwan Kenzari",  role: "Jafar",         img: marwankenzari },
    { name: "Navid Negahban",  role: "The Sultan",    img: navidnegahban },
    { name: "Nasim Pedrad",    role: "Dalia",         img: nasimpedrad },
    { name: "Billy Magnussen", role: "Prince Anders", img: billymagnussen }
  ]
},




cars3: {
  title: "Cars 3",
  director: "Brian Fee",                
  genres: ["Family", "Sports"],
  pills: ["2017", "1H 42M", "IMDb 6.7"],
  overview:
    "Lighting McQueen, a legendary racer, is overcome by new generation racers. He sets out to prove that he is the best racer in the world with the help of Cruz Ramirez.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1P6AOlPJEwtH1O3gIhcBsiefhFySa8yeX/view?usp=drive_link",

  accent: "217, 30, 38",
  theme: {
    buttonColor: "#d91e26",
    buttonGlow: "#d91e26",
    lineColor: "#ffc82e",
    backHover: "#e50914",
    castHover: "#ffc82e",
    cardHover: "#ffc82e",
    playHover: "#d91e26",
    cautionColor: "#ff3838",
    textColor: "#ffffff",
    castRoleColor: "gray",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    titleLayout: "half",
    heroOverlay: "linear-gradient(to top, rgba(6, 12, 32, 0.85) 0%, rgba(6, 12, 32, 0.25) 40%, transparent 65%)",
    infoBackground: "linear-gradient(135deg, #12306e 0%, #0a1a40 45%, #000000 100%)",
    castBackground: "linear-gradient(180deg, #0a1a40 0%, #000000 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594330/cars_3_r3d1be.jpg",                   
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594352/cars3_poster_k1ulcb.jpg",

  trailers: [
    {
      id: "2LeOH9AGJQM",
      alt: "Official Trailer",
      thumb: "https://i.ytimg.com/vi/E4K7JgPJ8-s/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAUBKEnEcbxIT45rWiLUAOP6fo9uw"
    },
    {
      id: "RbDNpwlvevA",
      alt: "Trailer Clip 2",
      thumb: "https://i.ytimg.com/vi/RbDNpwlvevA/hqdefault.jpg"
    },
    {
      id: "blN_6St_v7w",
      alt: "Trailer Clip 3",
      thumb: "https://i.ytimg.com/vi/blN_6St_v7w/hqdefault.jpg"
    }
  ],

  cast: [
    { name: "Owen Wilson",         role: "Lightning McQueen", img : owenwilson },
    { name: "Cristela Alonzo",     role: "Cruz Ramirez",      img : cristelaalonzo },
    { name: "Chris Cooper",        role: "Smokey",            img : chriscooper },
    { name: "Armie Hammer",        role: "Jackson Storm",    img : armiehammer },
    { name: "Nathan Fillion",      role: "Sterling",         img: nathanfillion },
    { name: "Larry the Cable Guy", role: "Mater",            img  : larrythecableguy },
    { name: "Kerry Washington",    role: "Natalie Certain",   img : kerrywashington },
    { name: "Bonnie Hunt",         role: "Sally Carrera",     img : bonniehunt }
  ]
},
cars2: {
  title: "Cars 2",
  director: "John Lasseter",            // not in the file
  genres: ["Family", "Sports"],
  pills: ["2011", "1H 42M", "IMDb 6.2"],
  overview:
    "Lightning McQueen and his pal Mater sets off on the journey to compete in the World Grand Prix race. However, their journey gets halted midway when Mater gets caught up in a strange adventure.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1Lh2phJCREdsH1Ew7Ao3dKZAAjZLNju8c/view?usp=drive_link",

  accent: "217, 30, 38",
  theme: {
    buttonColor: "#d91e26",
    buttonGlow: "#d91e26",
    lineColor: "#ffc82e",
    backHover: "#e50914",
    castHover: "#ffc82e",
    cardHover: "#ffc82e",
    playHover: "#d91e26",
    cautionColor: "#ff3838",
    textColor: "#ffffff",
    castRoleColor: "gray",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    titleLayout: "right-half",          // title starts at left:50vw
    heroOverlay: "linear-gradient(to top, rgba(6, 12, 32, 0.85) 0%, rgba(6, 12, 32, 0.25) 40%, transparent 65%)",
    infoBackground: "linear-gradient(135deg, #b3122a 0%, #6b1d1d 35%, #0b5a2e 100%)",
    castBackground: "linear-gradient(180deg, #0b5a2e 0%, #04170c 100%)"
    // no reviews section
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594330/cars_2_sb75or.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591095/cars2_poster_hdjgqs.jpg",

  trailers: [
    { id: "oFTfAdauCOo", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9SNmpSZOIqY0EkQgBqiW9_3n7hOfBQ8KoXHHOUE9PCg&s=10" },
    { id: "9b1rm1eECw8", alt: "Trailer Clip 2",  thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrbwwhsa0FxHcNVq1O1Axcpa6amRMzUT537G5H4FsLZA&s=10" },
    { id: "HvuFPsipTOc", alt: "Trailer Clip 3",  thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVZHyeknfF1RIPwrmJPxs-LrxHHDczV1aoHLvVThmHiw&s=10" }
  ],

  cast: [
    { name: "Owen Wilson",         role: "Lightning McQueen",   img: owenwilson },
    { name: "Larry the Cable Guy", role: "Mater",               img: larrythecableguy },
    { name: "Michael Caine",       role: "Finn McMissile",      img: michaelcaine },
    { name: "Emily Mortimer",      role: "Holley Shiftwell",    img: emilymortimer },
    { name: "Eddie Izzard",        role: "Sir Miles Axlerod",   img: eddieizzard },
    { name: "John Turturro",       role: "Francesco Bernoulli", img: johnturturro },
    { name: "Thomas Kretschmann",  role: "Professor Z",         img: thomaskretschmann },
    { name: "Joe Mantegna",        role: "Grem",                img: joemantegna }
  ]
},
cars: {
  title: "Cars",
  director: "John Lasseter",            // not in the file
  genres: ["Family", "Sports"],
  pills: ["2006", "1H 57M", "IMDb 7.3"],
  overview:
    "After the race at the Piston Cup Championship ends in a three-way tie-breaker, a rookie Lightning McQueen is desperate to make it to the winning position and take over the veteran Strip Weathers.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1SDW6xxsL41duRl7l6hnDzppFAg9rA934/view?usp=sharing",

  accent: "217, 30, 38",
  theme: {
    buttonColor: "#d91e26",
    buttonGlow: "#d91e26",
    lineColor: "#ffc82e",
    backHover: "#e50914",
    castHover: "#ffc82e",
    cardHover: "#ffc82e",
    playHover: "#d91e26",
    cautionColor: "#ff3838",
    textColor: "#ffffff",
    castRoleColor: "gray",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    titleLayout: "right-half",
    heroOverlay: "linear-gradient(to top, rgba(10, 6, 8, 0.85) 0%, rgba(10, 6, 8, 0.25) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 50% 125%, #8a2a14 0%, #2c1218 48%, #0f0a10 100%)",
    castBackground: "linear-gradient(180deg, #0f0a10 0%, #1d0e0e 100%)",
    reviewsBackground: "linear-gradient(360deg, #AD1B1B 20%, #CD9B3D 80%)",
    reviewCards: "light"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591246/cars1_bzwads.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591061/cars_poster_aqkd9y.jpg",

  trailers: [
    { id: "XszNWHhpaTc", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStDW_PUkJbxLH8pylFeQooRnKO7cG3XJ4xBs3awtweuA&s=10" },
    { id: "ODk1xDWZ0Ds", alt: "Trailer Clip 2",  thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHgj7SaI2kj6yPPi88UaGm6eeIc-8TqrxnswSPQgOu7w&s=10" },
    { id: "Y0hdEWXRqCI", alt: "Trailer Clip 3",  thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnDn1CyBg71YRo9gWEYpOc4Jn_5ggOd-KY3KUZXN_I5Q&s=10" }
  ],

  cast: [
    { name: "Owen Wilson",         role: "Lightning McQueen", img: owenwilson },
    { name: "Paul Newman",         role: "Doc Hudson",        img: paulnewman },
    { name: "Bonnie Hunt",         role: "Sally Carrera",     img: bonniehunt },
    { name: "Larry the Cable Guy", role: "Mater",             img: larrythecableguy },
    { name: "Tony Shalhoub",       role: "Luigi",             img: tonyshalhoub },
    { name: "Cheech Marin",        role: "Ramone",            img: cheechmarin },
    { name: "Michael Keaton",      role: "Chick Hicks",       img: michaelkeaton },
    { name: "George Carlin",       role: "Fillmore",          img: georgecarlin }
  ]
},



f1: {
  title: "F1",
  director: "Joseph Kosinski",          // not in the file (credit is commented out)
  genres: ["Sports", "Drama"],
  pills: ["2025", "2H 36M", "IMDb 7.6", "R"],
  overview:
    "In the 1990s, Sonny Hayes was Formula 1's most promising driver until an accident on the track nearly ended his career. Thirty years later, the owner of a struggling Formula 1 team convinces Sonny to return to racing and become the best in the world. Driving alongside the team's hotshot rookie, Sonny soon learns that the road to redemption is not something you can travel alone.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1O6rvsPvAi4M9p8oSdXLuvghShzA6fk4o/view?usp=drive_link",

  accent: "183, 201, 198",              // --accent: #b7c9c6
  theme: {
    buttonColor: "#b7c9c6",
    buttonGlow: "#b7c9c6",
    lineColor: "#b7c9c6",
    backHover: "#b7c9c6",
    castHover: "#e50914",
    cardHover: "#b7c9c6",
    playHover: "#b7c9c6",
    cautionColor: "#ff3838",
    textColor: "#ffffff",
    castRoleColor: "gray",
    buttonTextColor: "goldenrod",
    movieTitleColor: "goldenrod",
    titleFont: "'Titillium Web', 'Arial Black', Impact, sans-serif",   // italic, weight 900
    titleLayout: "left",                // bottom-left, left:50px, 165px, skewed -6deg
    heroOverlay: "none",                // f1.html has no hero gradient overlay
    infoBackground: "radial-gradient(circle at center, #1b2022 0%, #0a0c0d 100%)",
    castBackground: "#0a0b10"
    // reviews come from review.js (see notes)
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594399/f1_to2v9m.jpg",                      
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594440/f1_poster_i8mlyh.jpg",

  trailers: [
    { id: "8yh9BPUBbbQ", alt: "Official Trailer", thumb: "https://i.ytimg.com/vi/69ffwl-8pCU/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCmJOBfB204eD_SFStg8JnFPKhTzQ" },
    { id: "kyn3p8bItSE", alt: "Trailer Clip 2",   thumb: "https://i.ytimg.com/vi/kyn3p8bItSE/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLDTo_BDxnWiq_CO5a5xMLYfxrKupw" },
    { id: "RUJip1TTp_E", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO-jP6lgDDt1pDJsM-Wbz_fToKnovC62IFKaUepRYDZQ&s=10" }
  ],

  cast: [
    { name: "Brad Pitt",      role: "Sonny Hayes",      img: bradpitt },
    { name: "Damson Idris",   role: "Joshua Pearce",    img: damsonidris },
    { name: "Javier Bardem",  role: "Ruben Cervantes",  img: javierbardem },
    { name: "Kerry Condon",   role: "Kate McKenna",     img: kerrycondon },
    { name: "Tobias Menzies", role: "Peter Banning",    img: tobiasmenzies },
    { name: "Kim Bodnia",     role: "Kaspar Smolinski", img: kimbodnia }
  ]
},

  
thefallguy: {
  title: "The Fall Guy",
  director: "David Leitch",
  genres: ["Action", "Comedy"],
  pills: ["2024", "2H 6M", "IMDb 6.9", "PG-13"],
  overview:
    "Colt Seavers is a battle-scarred stuntman who has left the business after an injury. When the star of a big film goes missing, he is pulled back in to find him and, along the way, to win back the director he left behind.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1OeCgG1Zt04UnsgOsTidPl8DVB1lKu5X3/view?usp=sharing",
 accent: "255, 210, 31",
theme: {
  buttonColor: "#e8590c",
  buttonGlow: "rgba(255, 138, 31, 0.5)",
  lineColor: "#ffd21f",
  backHover: "#e8590c",
  castHover: "#ffd21f",
  cardHover: "#ffd21f",
  playHover: "#e8590c",
  cautionColor: "#ffd21f",
  textColor: "#e6eefc",
  castRoleColor: "#9db6de",
  titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
  heroOverlay: "linear-gradient(to top, rgba(6, 20, 47, 0.9) 0%, rgba(6, 20, 47, 0.25) 40%, transparent 65%)",
  infoBackground: "radial-gradient(ellipse at 90% 110%, rgba(255, 138, 31, 0.35) 0%, transparent 55%), linear-gradient(160deg, #0f3a7a 0%, #06142f 100%)",
  castBackground: "linear-gradient(180deg, #06142f 0%, #030a1a 100%)",
  reviewsBackground: "linear-gradient(180deg, #030a1a 0%, #0f3a7a 60%, #c2570f 100%)"
},
  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594695/the_fall_guy_zjvbzv.jpg", 
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594683/the_fall_guy_poster_dbw2d6.jpg",
  trailers: [
    { id: "j7jPnwVGdZ8", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEl0oSvHQvDSDTPmu00wcLPyId1-BoZV5dtGc6BNoO5A&s=10" },
    { id: "mczCiT1fe2E", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOId8VJeEryxaWfnULw7zP2JOESQy0N6kw-g8bzN-jQw&s=10" },
    { id: "6bF_piyo0dg", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJNm1BbnWDkx7GRN29mnRNuCR3dAxOyxJ9gok98rKkDQ&s=10" }
  ],
  cast: [
    { name: "Ryan Gosling",         role: "Colt Seavers", img: ryangosling },
    { name: "Emily Blunt",          role: "Jody Moreno",  img: emilyblunt },
    { name: "Aaron Taylor-Johnson", role: "Tom Ryder",    img: aarontaylorjohnson },
    { name: "Hannah Waddingham",    role: "Gail Meyer",   img: hannahwaddingham },
    { name: "Winston Duke",         role: "Dan Tucker",   img: winstonduke },
    { name: "Teresa Palmer",        role: "Iris",         img: teresapalmer },
    { name: "Stephanie Hsu",        role: "Alma Milan",   img: stephaniehsu }
  ]
},

damsel: {
  title: "Damsel",
  director: "Juan Carlos Fresnadillo",
  genres: ["Fantasy", "Adventure", "Action"],
  pills: ["2024", "1H 50M", "IMDb 6.2", "PG-13"],
  overview:
    "A young woman agrees to marry a handsome prince, only to find the marriage was a trap. She is thrown into a cave with a fire-breathing dragon and must rely on her wits and courage to survive.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1-B_wrC6oO8OBF_XEFW-JxCrLxGJjRC_n/view?usp=sharing",
  accent: "224, 86, 31",
theme: {
  buttonColor: "#c4491a",
  buttonGlow: "rgba(224, 86, 31, 0.5)",
  lineColor: "#3aa6b9",
  backHover: "#c4491a",
  castHover: "#e0561f",
  cardHover: "#3aa6b9",
  playHover: "#c4491a",
  cautionColor: "#ff8a4c",
  textColor: "#c9dade",
  castRoleColor: "#7f9ba2",
  titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
  heroOverlay: "linear-gradient(to top, rgba(2, 5, 7, 0.95) 0%, rgba(2, 5, 7, 0.35) 40%, transparent 65%)",
  infoBackground: "radial-gradient(ellipse at 50% -10%, rgba(40, 130, 150, 0.35) 0%, transparent 60%), linear-gradient(180deg, #08161b 0%, #020507 100%)",
  castBackground: "linear-gradient(180deg, #020507 0%, #04090c 100%)",
  reviewsBackground: "linear-gradient(180deg, #04090c 0%, #0b2a33 70%, #3a1208 100%)"
},
  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591262/damsel_ysszny.jpg",
   poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594349/damsel_poster_ul3eg9.jpg",
  trailers: [
    { id: "iM150ZWovZM?", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQby_6rBH8MgbXWlgBHf85CEFyEoIVO68TAVqksYiB52A&s=10" },
    { id: "xsJZGIpO1lM", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpkmDOjOhkjNeDvpz6o9Yu_M49MIus0P3my5ogO-EMYA&s=10" },
    { id: "7fbuEIIIp3g", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAV5-e0X92OD13-ZLe2-RgREGGglg__hKgm4Bvs2y1Dg&s=10" }
  ],
  cast: [
    { name: "Millie Bobby Brown", role: "Elodie",              img: milliebobbybrown },
    { name: "Ray Winstone",       role: "Lord Bayford",        img: raywinstone },
    { name: "Angela Bassett",     role: "Queen Isabelle",      img: angelabassett },
    { name: "Nick Robinson",      role: "Prince Henry",        img: nickrobinson },
    { name: "Robin Wright",       role: "Lady Bayford",        img: robinwright },
    { name: "Brooke Carter",      role: "Floria",              img: brookecarter },
    { name: "Shohreh Aghdashloo", role: "The Dragon (voice)",  img: shohrehaghdashloo }
  ]
},



interstellar: {
  title: "Interstellar",
  director: "Christopher Nolan",
  genres: ["Sci-Fi", "Adventure", "Drama"],
  pills: ["2014", "2H 49M", "IMDb 8.7", "PG-13"],
  overview:
    "With Earth's crops failing and humanity running out of time, a former pilot joins a team of explorers sent through a wormhole near Saturn to find a new home for the human race, at the cost of leaving his children behind.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/10YyGXbFtcX5lvKT4iLi0N-CRcXh29fq9/view?usp=sharing",
  accent: "217, 154, 43",
theme: {
  buttonColor: "#b8741a",
  buttonGlow: "rgba(217, 154, 43, 0.45)",
  lineColor: "#d99a2b",
  backHover: "#b8741a",
  castHover: "#d99a2b",
  cardHover: "#d99a2b",
  playHover: "#b8741a",
  cautionColor: "#f0b55a",
  textColor: "#d3e2e6",
  castRoleColor: "#9fb8be",
  titleFont: "'Cormorant Garamond', Georgia, serif",
  heroOverlay: "linear-gradient(to top, rgba(4, 16, 22, 0.9) 0%, rgba(4, 16, 22, 0.3) 40%, transparent 65%)",
  infoBackground: "radial-gradient(ellipse at 50% 120%, rgba(200, 134, 31, 0.35) 0%, transparent 55%), linear-gradient(180deg, #0c3b48 0%, #061a22 100%)",
  castBackground: "linear-gradient(180deg, #061a22 0%, #02090d 100%)",
  reviewsBackground: "linear-gradient(180deg, #02090d 0%, #0a2a33 70%, #3a2a0e 100%)"
},
  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794577693/interstellar_smxyyh.jpg", 
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591644/interstellar_poster_whsgsl.jpg",
  trailers: [
    { id: "zSWdZVtXT7E", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9K6Gag0983qcPjdDTWU_IhEfGKImnOy_BRIC1RW_X0w&s=10" },
    { id: "nyc6RJEEe0U", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCVk0-sJMM5QIbCiVm1Psuuf-F5-yRl2i_BuRJM0lGpA&s=10" },
    { id: "u-ElPzExvPA", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxzWrkowDUs8AjEkbLmB9bUePungqH7zCml9ZqJnKemA&s" }
  ],
  cast: [
    { name: "Matthew McConaughey", role: "Cooper",           img: matthewmcconaughey },
    { name: "Anne Hathaway",       role: "Dr. Amelia Brand", img: annehathaway },
    { name: "Jessica Chastain",    role: "Murph (adult)",    img: jessicachastain },
    { name: "Michael Caine",       role: "Professor Brand",  img: michaelcaine },
    { name: "Casey Affleck",       role: "Tom (adult)",      img: caseyaffleck },
    { name: "Mackenzie Foy",       role: "Murph (young)",    img: mackenziefoy },
    { name: "Matt Damon",          role: "Dr. Mann",         img: mattdamon2 }
  ]
},

deadpool: {
  title: "Deadpool",
  director: "Tim Miller",
  genres: ["Action", "Comedy", "Adventure"],
  pills: ["2016", "1H 48M", "IMDb 8.0", "R"],
  overview:
    "Wade Wilson, a wisecracking former special-forces mercenary, is left disfigured after a brutal experiment that also gives him accelerated healing. He puts on a red mask, takes the name Deadpool, and sets out to hunt down the man who ruined his life.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/16FBA5GaUS6b86jmHYbuUzhtwxoRJsHbY/view?usp=sharing",

  accent: "200, 16, 46",
  theme: {
    buttonColor: "#c8102e",
    buttonGlow: "rgba(200, 16, 46, 0.5)",
    lineColor: "#c8102e",
    backHover: "#c8102e",
    castHover: "#c8102e",
    cardHover: "#c8102e",
    playHover: "#c8102e",
    cautionColor: "#ff6b3d",
    textColor: "#e8e6e6",
    castRoleColor: "#a8a3a3",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 4, 5, 0.92) 0%, rgba(8, 4, 5, 0.3) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 30% 110%, rgba(255, 140, 40, 0.28) 0%, transparent 55%), linear-gradient(160deg, #1a0a0d 0%, #070304 100%)",
    castBackground: "linear-gradient(180deg, #070304 0%, #14080b 100%)",
    reviewsBackground: "linear-gradient(180deg, #14080b 0%, #2a0a10 70%, #5a0d18 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591275/deadpool_wx0kyh.jpg",             // the wide wallpaper (finger on mask, burning city)
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591277/deadpool_poster_qcpz4y.jpg",    // the tall poster (hands on cheeks, white background)

  trailers: [
    { id: "Xithigfg7dA", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkj5wRF261X_CWyVH3kCc2XvqyCqLI3HTUjpS3vD-2aQ&s=10" },
    { id: "Sy8nPI85Ih4", alt: "Trailer Clip 2",   thumb: "https://i.ytimg.com/vi/_KIVsbQgr2w/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLDDPRKk4xvaqdt7r89ZmFhLZ-qH-Q" },
    { id: "X-EyQsMQQtE", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPXraFYJ-Qrf1rJKSt2Z1bgp4EN6zlNc1dJlEkZE3Uxw&s=10" }
  ],

  cast: [
    { name: "Ryan Reynolds",        role: "Wade Wilson / Deadpool",     img: ryanreynolds },
    { name: "Morena Baccarin",      role: "Vanessa",                    img: morenabaccarin },
    { name: "T.J. Miller",          role: "Weasel",                     img: tjmiller },
    { name: "Ed Skrein",            role: "Francis / Ajax",             img: edskrein },
    { name: "Gina Carano",          role: "Angel Dust",                 img: ginacarano },
    { name: "Brianna Hildebrand",   role: "Negasonic Teenage Warhead",  img: briannahildebrand },
    { name: "Stefan Kapičić",       role: "Colossus (voice)",           img: stefankapicic }
  ]
},

deadpool2: {
  title: "Deadpool 2",
  director: "David Leitch", 
  genres: ["Action", "Comedy", "Adventure"],
  pills: ["2018", "1H 59M", "IMDb 7.6", "R"],
  overview:
    "After a personal tragedy, Wade Wilson forms the X-Force to protect a troubled young mutant from Cable, a brutal time-traveling soldier. Along the way he finds out what it takes to build a family, with plenty of gunfire and bad jokes.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1T7BeA6eHpaDv949IkQpROXtbiU9cjp1r/view?usp=sharing",

  accent: "200, 16, 46",
  theme: {
    buttonColor: "#c8102e",
    buttonGlow: "rgba(200, 16, 46, 0.5)",
    lineColor: "#d9a441",
    backHover: "#c8102e",
    castHover: "#d9a441",
    cardHover: "#d9a441",
    playHover: "#c8102e",
    cautionColor: "#e8b04a",
    textColor: "#d6dde3",
    castRoleColor: "#8f9ba5",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 8, 12, 0.92) 0%, rgba(4, 8, 12, 0.3) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 30% 40%, rgba(200, 210, 215, 0.14) 0%, transparent 55%), linear-gradient(160deg, #0c1a24 0%, #04070a 100%)",
    castBackground: "linear-gradient(180deg, #04070a 0%, #0a121a 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a121a 0%, #1a0a0f 70%, #4a0d18 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594358/deadpool2_uvxnpa.jpg",              // wide wallpaper: Deadpool on the chair with shell casings
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594360/Deadpool2_poster_vmr30t.jpg",     // tall poster: red "2" with Deadpool, Cable and Domino

  trailers: [
    { id: "20bpjtCbCz0", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRroZJTXu59f7Ju7XGP8F7-wsaqv6UlgkU-9p3SYXb1wQ&s=10" },
    { id: "E0lW1dWa6Ak", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG7IOTvrrFPRhYAzH8nz94n-89BM0rWY_VkxMAKwo7gQ&s=10" },
    { id: "xfrRQnmHDBQ", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3HIGZGVNkqH5c3A05J_rEOYopPdpb_kiQa3o_H0VBrQ&s=10" }
  ],

  cast: [
    { name: "Ryan Reynolds",     role: "Wade Wilson / Deadpool",    img: ryanreynolds },
    { name: "Josh Brolin",       role: "Cable",                     img: joshbrolin },
    { name: "Morena Baccarin",   role: "Vanessa",                   img: morenabaccarin },
    { name: "Zazie Beetz",       role: "Domino",                    img: zaziebeetz },
    { name: "T.J. Miller",       role: "Weasel",                    img: tjmiller },
    { name: "Rob Delaney",      role: "Peter",                    img: robdelaney },
    { name: "Julian Dennison",   role: "Russell / Firefist",        img: juliandennison },
    { name: "Brianna Hildebrand", role: "Negasonic Teenage Warhead", img: briannahildebrand },
    { name: "Stefan Kapičić",    role: "Colossus (voice)",          img: stefankapicic }
  ]
},

deadpoolwolverine: {
  title: "Deadpool & Wolverine",
  director: "Shawn Levy",
  genres: ["Action", "Comedy", "Adventure"],
  pills: ["2024", "2H 8M", "IMDb 7.6", "R"],
  overview:
    "A listless Wade Wilson is pulled out of retirement by the Time Variance Authority. To save his world, he must team up with a reluctant, battle-worn Wolverine on a mission that could change the fate of the multiverse.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1OJRuxGry8RXP3AkkNdhRlAqoqRqxgapz/view?usp=sharing",

  accent: "255, 176, 32",
  theme: {
    buttonColor: "#c8102e",
    buttonGlow: "rgba(255, 120, 30, 0.55)",
    lineColor: "#ffb020",
    backHover: "#c8102e",
    castHover: "#ffb020",
    cardHover: "#ffb020",
    playHover: "#c8102e",
    cautionColor: "#ff8a3d",
    textColor: "#ece4dc",
    castRoleColor: "#a89f98",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 5, 4, 0.92) 0%, rgba(10, 5, 4, 0.3) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 85% 110%, rgba(255, 110, 20, 0.35) 0%, transparent 55%), linear-gradient(160deg, #241613 0%, #0a0605 100%)",
    castBackground: "linear-gradient(180deg, #0a0605 0%, #1a100c 100%)",
    reviewsBackground: "linear-gradient(180deg, #1a100c 0%, #3a1409 70%, #8a2a0c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594365/deadpool_wolverine_seow7j.jpg",             // wide wallpaper: fire and smoke background
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594356/deadpool_wolverine_poster_suwko8.jpg",    // tall poster: both leaning on the car, white background

  trailers: [
    { id: "73_1biulkYk", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShimJvd8qRSmpR1akTf3VlmgU9PblvFi-xcdQ7fEfROA&s=10" },
    { id: "U82c4bArFJ0", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZf-tj6AY-B2ue3444A2BFGaxG-3yY7EubDza9XfKlvw&s=10" },
    { id: "uUJ-kuzkKQM", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7OdT4E7ATlYHA3PtsiBDdIE_xdMfa31UedNuG1khK6A&s=10" }
  ],

  cast: [
    { name: "Ryan Reynolds",    role: "Wade Wilson / Deadpool",   img: ryanreynolds },
    { name: "Hugh Jackman",     role: "Logan / Wolverine",        img: hughjackman },
    { name: "Emma Corrin",      role: "Cassandra Nova",           img: emmacorrin },
    { name: "Matthew Macfadyen", role: "Mr. Paradox",             img: matthewmacfadyen },
    { name: "Rob Delaney",      role: "Peter",                    img: robdelaney },
    { name: "Leslie Uggams",    role: "Blind Al",                 img: leslieuggams },
    { name: "Dafne keen",       role: "Laura",                 img: dafnekeen },
    { name: "Morena Baccarin",  role: "Vanessa",                  img: morenabaccarin },
    { name: "Channing Tatum",  role: "Gambit",                  img: channingtatum },
    { name: "Chris Evans",  role: "Johnny Storm",                  img: chrisevans }
  ]
},



fordvsferrari: {
  title: "Ford vs Ferrari",
  director: "James Mangold",
  genres: ["Sports", "Drama", "History"],
  pills: ["2019", "2H 32M", "IMDb 8.1", "PG-13"],
  overview:
    "American car designer Carroll Shelby and fearless British driver Ken Miles are hired by Ford to build a car that can beat Ferrari at the 24 Hours of Le Mans. They take on corporate meddling and the limits of engineering to chase the greatest race of their lives.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1jLucUhar9zqt0yDcPHkAzH2TMAaC3h8p/view?usp=sharing",

  accent: "210, 75, 70",
  theme: {
    buttonColor: "#c9443f",
    buttonGlow: "rgba(210, 75, 70, 0.5)",
    lineColor: "#78acc6",
    backHover: "#c9443f",
    castHover: "#78acc6",
    cardHover: "#78acc6",
    playHover: "#c9443f",
    cautionColor: "#e8b27a",
    textColor: "#e3e6ea",
    castRoleColor: "#9aa6b0",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 12, 16, 0.92) 0%, rgba(10, 12, 16, 0.3) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 15% 100%, rgba(232, 160, 80, 0.28) 0%, transparent 55%), linear-gradient(160deg, #1b2530 0%, #0a0d12 100%)",
    castBackground: "linear-gradient(180deg, #0a0d12 0%, #131a22 100%)",
    reviewsBackground: "linear-gradient(180deg, #131a22 0%, #1d2b38 65%, #4a2a1c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594380/ford_vs_ferrari_dd3z0y.jpg",             // wide: sunset, desert hills, the GT40
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591583/ford_vs_ferrari_poster_mpwuxm.jpg",    // tall: red and blue stripes, Damon and Bale

  trailers: [
    { id: "zyYgDtY2AMY", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiCoBZRb9TZGE0jZqH2xTCRUF_KhFoJnDviYRdnDkQGw&s=10" },
    { id: "ac8_ds5nLSA", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR72AArLL43UT95rnxuD3_XONMO8uvAzMofuBL6Lz-icw&s=10" },
    { id: "7UmSR5vHPGM", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKEQt81J-Kofa98yh-bn4gZvuamtkrOB-Bk-qfKeCb7w&s=10" }
  ],

  cast: [
    { name: "Matt Damon",       role: "Carroll Shelby", img: mattdamon },
    { name: "Christian Bale",   role: "Ken Miles",      img: christianbale },
    { name: "Jon Bernthal",     role: "Lee Iacocca",    img: jonbernthal },
    { name: "Caitríona Balfe",  role: "Mollie Miles",   img: caitrionabalfe },
    { name: "Josh Lucas",       role: "Leo Beebe",      img: joshlucas },
    { name: "Noah Jupe",        role: "Peter Miles",    img: noahjupe },
    { name: "Tracy Letts",      role: "Henry Ford II",  img: tracyletts },
    { name: "Remo Girone",      role: "Enzo Ferrari",   img: remogirone }
  ]
},

shazam: {
  title: "Shazam!",
  director: "David F. Sandberg",
  genres: ["Action", "Comedy", "Fantasy"],
  pills: ["2019", "2H 12M", "IMDb 7.0", "PG-13"],
  overview:
    "Fourteen-year-old foster kid Billy Batson is chosen by an ancient wizard and gains the power to turn into a grown-up superhero just by shouting one word. While he tries out his new powers with his foster brother, he has to face Dr. Sivana, a villain hunting for the same magic.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/19J_ifMyjRfszV-9M4FA0AsYLkBa2pjoF/view?usp=sharing",

  accent: "232, 160, 32",
  theme: {
    buttonColor: "#d4321f",
    buttonGlow: "rgba(255, 110, 30, 0.55)",
    lineColor: "#e8a020",
    backHover: "#d4321f",
    castHover: "#e8a020",
    cardHover: "#e8a020",
    playHover: "#d4321f",
    cautionColor: "#ffb23d",
    textColor: "#eadfd2",
    castRoleColor: "#b09a85",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 5, 3, 0.92) 0%, rgba(10, 5, 3, 0.3) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 90% 40%, rgba(255, 110, 30, 0.25) 0%, transparent 55%), linear-gradient(160deg, #2a170d 0%, #090403 100%)",
    castBackground: "linear-gradient(180deg, #090403 0%, #1a0d07 100%)",
    reviewsBackground: "linear-gradient(180deg, #1a0d07 0%, #3a1608 65%, #7a2a0c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591769/shazam_szaj1w.jpg",             // wide wallpaper: Shazam with bubblegum, dark brown wall
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594546/shazam_poster_wkdbzn.jpg",    // tall poster: Billy and Shazam sitting on the ledge

  trailers: [
    { id: "go6GEIrcvFY", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl8AHS6oEeJhzBUtfV75rDNyCnNqJDNPeVXo9hsyLPTg&s=10" },
    { id: "XJPtjncmIc8", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6LMenK2xOMb11r0BevqI2JFBHlAOG6D8KI_KOys_-PA&s=10" },
    { id: "TsvSMUVmwcc", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGgahrfbEnGx6uyNA81-NDJaw01fCqFlp2D6BIyZoODQ&s=10" }
  ],

  cast: [
    { name: "Zachary Levi",      role: "Shazam / Billy Batson (adult)", img: zacharylevi },
    { name: "Asher Angel",       role: "Billy Batson",                  img: asherangel },
    { name: "Mark Strong",       role: "Dr. Thaddeus Sivana",           img: markstrong },
    { name: "Jack Dylan Grazer", role: "Freddy Freeman",                img: jackdylangrazer },
    { name: "Djimon Hounsou",    role: "The Wizard",                    img: djimonhounsou },
    { name: "Grace Fulton",      role: "Mary Bromfield",                img: gracefulton },
    { name: "Faithe Herman",     role: "Darla Dudley",                  img: faitheherman },
    { name: "Ian Chen",          role: "Eugene Choi",                   img: ianchen }
  ]
},

bladerunner2049: {
  title: "Blade Runner 2049",
  director: "Denis Villeneuve",
  genres: ["Sci-Fi", "Thriller", "Drama"],
  pills: ["2017", "2H 43M", "IMDb 8.0", "R"],
  overview:
    "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that could plunge what is left of society into chaos. His discovery leads him to track down Rick Deckard, a former blade runner who has been missing for thirty years.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1fgEN1z5H8YWCZ_lpjk_Vf1GcPv_SDdiH/view?usp=sharing",

  accent: "255, 140, 20",
  theme: {
    buttonColor: "#d4561a",
    buttonGlow: "rgba(255, 140, 20, 0.5)",
    lineColor: "#ff8c14",
    backHover: "#d4561a",
    castHover: "#2bb3c9",
    cardHover: "#2bb3c9",
    playHover: "#d4561a",
    cautionColor: "#ffb04a",
    textColor: "#f0e4d4",
    castRoleColor: "#a8a08f",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(30, 10, 2, 0.94) 0%, rgba(30, 10, 2, 0.5) 40%, rgba(30, 10, 2, 0.1) 70%, transparent 100%)",
    infoBackground: "radial-gradient(ellipse at 90% 20%, rgba(43, 179, 201, 0.2) 0%, transparent 50%), linear-gradient(160deg, #3a1a08 0%, #0c0502 100%)",
    castBackground: "linear-gradient(180deg, #0c0502 0%, #0a1a20 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a1a20 0%, #1c1a14 55%, #8a3a0c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794590997/bladerunner2049_viqnor.jpg",             // wide: figure walking in the orange fog
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591002/bladerunner2049_poster_zk94nz.jpg",    // tall: orange and teal split, Gosling and Ford

  trailers: [
    { id: "gCcx85zbxz4", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWl7CdoEU4qlYFhBZQXfeJeyVh9_dOBX7NPWgZgS9XRA&s" },
    { id: "nGBYEUNKPmo", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM2vmjaKGPAetrrR5Y61INsVFBzZ5v8HOcEnuypE_VAw&s=10" },
    { id: "ycdD1exJOEw?", alt: "Trailer Clip 3",   thumb: "https://i.ytimg.com/vi/ycdD1exJOEw/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLD6MMcA6cf-i9bcUZiX2VWzSeCbDA" }
  ],

  cast: [
    { name: "Ryan Gosling",   role: "Officer K",          img: ryangosling},
    { name: "Harrison Ford",  role: "Rick Deckard",       img: harrisonford },
    { name: "Ana de Armas",   role: "Joi",                img: anadearmas },
    { name: "Jared Leto",     role: "Niander Wallace",    img: jaredleto },
    { name: "Sylvia Hoeks",   role: "Luv",                img: sylviahoeks },
    { name: "Robin Wright",   role: "Lt. Joshi",          img: robinwright },
    { name: "Mackenzie Davis", role: "Mariette",          img: mackenziedavis },
    { name: "Dave Bautista",  role: "Sapper Morton",      img: davebautista }
  ]
},

topgunmaverick: {
  title: "Top Gun: Maverick",
  director: "Joseph Kosinski",
  genres: ["Action", "Drama"],
  pills: ["2022", "2H 10M", "IMDb 8.2", "PG-13"],
  overview:
    "After more than thirty years of service as one of the Navy's top aviators, Pete \"Maverick\" Mitchell is still pushing the envelope as a test pilot. He is called back to train a detachment of elite graduates for a dangerous mission, and has to face the ghosts of his past and the pilot he once lost.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1yBkeI-391AYaDBxk9sHjXgtWho2jq04D/view?usp=sharing",

  accent: "232, 160, 60",
  theme: {
    buttonColor: "#b8641a",
    buttonGlow: "rgba(232, 160, 60, 0.5)",
    lineColor: "#e8a03c",
    backHover: "#b8641a",
    castHover: "#e8a03c",
    cardHover: "#e8a03c",
    playHover: "#b8641a",
    cautionColor: "#f0b25a",
    textColor: "#ece6dc",
    castRoleColor: "#a8a398",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 10, 14, 0.92) 0%, rgba(8, 10, 14, 0.3) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 20% 100%, rgba(240, 170, 70, 0.28) 0%, transparent 55%), linear-gradient(160deg, #18222f 0%, #080a0e 100%)",
    castBackground: "linear-gradient(180deg, #080a0e 0%, #121a24 100%)",
    reviewsBackground: "linear-gradient(180deg, #121a24 0%, #2a2218 65%, #7a5a2a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594752/topgunmaverick_ukjdid.jpg",             // wide: jacket back, sunset, jet
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594754/topgunmaverick_poster_lfczaq.jpg",    // tall: Cruise with the cast collage

  trailers: [
    { id: "giXco2jaZ_4", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG7r00XcMCO3fStn2pGFyhs_QBZcFaIlV9U5pMUqPBuw&s=10" },
    { id: "HnnyzPxtzzg", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyeUoWHGYLegTLGqWYoBwWm4i9ZZttYhLhhLXGZBZv5w&s=10" },
    { id: "IXbnzEHZDPg", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRArUosznILjk4tgMJuvXidxym-ojoD6B9H22XLHIfhNA&s" }
  ],

  cast: [
    { name: "Tom Cruise",      role: "Capt. Pete \"Maverick\" Mitchell",   img: tomcruise },
    { name: "Miles Teller",    role: "Lt. Bradley \"Rooster\" Bradshaw",   img: milesteller },
    { name: "Jennifer Connelly", role: "Penny Benjamin",                   img: jenniferconnelly },
    { name: "Jon Hamm",        role: "Vice Adm. Beau \"Cyclone\" Simpson", img: jonhamm },
    { name: "Glen Powell",     role: "Lt. Jake \"Hangman\" Seresin",       img: glenpowell },
    { name: "Monica Barbaro",  role: "Lt. Natasha \"Phoenix\" Trace",      img: monicabarbaro },
    { name: "Lewis Pullman",   role: "Lt. Robert \"Bob\" Floyd",           img: lewispullman },
    { name: "Ed Harris",       role: "Rear Adm. Chester \"Hammer\" Cain",  img: edharris }
  ]
},


mastersoftheuniverse: {
  title: "Masters of the Universe",
  director: "Travis Knight",
  genres: ["Action", "Fantasy", "Adventure"],
  pills: ["2026", "2H 12M", "IMDb 6.8", "PG-13"],
  overview:
    "Prince Adam must save his family and his world from the evil Skeletor. Teaming up with his closest allies, Teela and Duncan, also known as Man-At-Arms, he embraces his true destiny as He-Man, the most powerful man in the universe.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1Ih2fN6xiVMG2joDVBl_O15fblkmJGXPO/view?usp=sharing",

  accent: "224, 72, 42",
  theme: {
    buttonColor: "#c9381c",
    buttonGlow: "rgba(224, 72, 42, 0.55)",
    lineColor: "#f0a030",
    backHover: "#c9381c",
    castHover: "#4aa8ff",
    cardHover: "#4aa8ff",
    playHover: "#c9381c",
    cautionColor: "#ff9a4a",
    textColor: "#e6dcea",
    castRoleColor: "#a597ae",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 4, 12, 0.93) 0%, rgba(10, 4, 12, 0.35) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 85% 110%, rgba(224, 72, 42, 0.3) 0%, transparent 55%), radial-gradient(ellipse at 10% 0%, rgba(90, 60, 160, 0.25) 0%, transparent 50%), linear-gradient(160deg, #1c0c1c 0%, #08030a 100%)",
    castBackground: "linear-gradient(180deg, #08030a 0%, #160a1a 100%)",
    reviewsBackground: "linear-gradient(180deg, #160a1a 0%, #2a0c14 65%, #6a1a10 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594760/mastersoftheuniverse_ajqinp.jpg",             // wide: He-Man facing Skeletor, embers
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594462/masteroftheuniverse_poster_glwqgp.jpg",    // tall: He-Man, Teela, Man-At-Arms, skull sky

 
trailers: [
  {
    id: "ZmEx7wQI6RY",
    alt: "Official Teaser Trailer",
    thumb: "https://img.youtube.com/vi/ZmEx7wQI6RY/hqdefault.jpg"
  },
  {
    id: "rJSmz-zhDxE",
    alt: "Official Final Trailer",
    thumb: "https://img.youtube.com/vi/rJSmz-zhDxE/hqdefault.jpg"
  },
  {
    id: "ggJ7UtddIvo",
    alt: "The Crescendo - Movie Clip",
    thumb: "https://img.youtube.com/vi/ggJ7UtddIvo/hqdefault.jpg"
  }
],


  cast: [
    { name: "Nicholas Galitzine",   role: "Prince Adam / He-Man",     img: nicholasgalitzine },
    { name: "Camila Mendes",        role: "Teela",                    img: camilamendes },
    { name: "Idris Elba",           role: "Duncan / Man-At-Arms",     img: idriselba },
    { name: "Jared Leto",           role: "Skeletor",                 img: jaredleto2 },
    { name: "Alison Brie",          role: "Evil-Lyn",                 img: alisonbrie },
    { name: "Sam C. Wilson",        role: "Trap Jaw",                 img: samcwilson },
    { name: "Jóhannes Haukur Jóhannesson", role: "Fisto",             img: johanneshaukurjohannesson },
    { name: "Kojo Attah",           role: "Tri-Klops",                img: kojoattah }
  ]
},
manofsteel: {
  title: "Man of Steel",
  director: "Zack Snyder",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2013", "2H 23M", "IMDb 7.1", "PG-13"],
  overview:
    "Raised in rural Kansas, Clark Kent grows up hiding the extraordinary powers he was born with. When he learns he came from the doomed planet Krypton, he must step out of the shadows to face General Zod, who arrives to remake Earth in the image of his lost world.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1fAVtPIBKG8OR_Uds2lwqxAhWsuvHA5uT/view?usp=sharing",

  accent: "168, 20, 31",
  theme: {
    buttonColor: "#a8141f",
    buttonGlow: "rgba(168, 20, 31, 0.55)",
    lineColor: "#7fb2d8",
    backHover: "#a8141f",
    castHover: "#7fb2d8",
    cardHover: "#7fb2d8",
    playHover: "#a8141f",
    cautionColor: "#e08a7a",
    textColor: "#e3e8ec",
    castRoleColor: "#8d9aa5",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(5, 8, 11, 0.94) 0%, rgba(5, 8, 11, 0.55) 40%, rgba(5, 8, 11, 0.15) 70%, transparent 100%)",
    infoBackground: "radial-gradient(ellipse at 20% 100%, rgba(127, 178, 216, 0.2) 0%, transparent 55%), linear-gradient(160deg, #1d252c 0%, #06090c 100%)",
    castBackground: "linear-gradient(180deg, #06090c 0%, #121a21 100%)",
    reviewsBackground: "linear-gradient(180deg, #121a21 0%, #24161a 65%, #5a0f18 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594479/manofsteel_jlrbzy.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591736/The_best_2013_movie_aifocv.jpg",

  trailers: [
    { id: "T6DJcgm3wNY", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUA_VsekmCHhZilHGMtquFgq1-b4lQilh5ygeNXlgREw&s=10" },
    { id: "KVu3gS7iJu4", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRdGC7sO-LNo2DnzMteuV_vr7yqzFgOyZrpL49NuOrUQ&s=10" },
    { id: "76GpM2OVbYo", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnQqqDF5e-nEEdXsG3437coz8ZhWKsz1rzLX4TmBkDAQ&s=10" }
  ],

  cast: [
    { name: "Henry Cavill",       role: "Clark Kent / Kal-El", img: henrycavill },
    { name: "Amy Adams",          role: "Lois Lane",           img: amyadams },
    { name: "Michael Shannon",    role: "General Zod",         img: michaelshannon },
    { name: "Kevin Costner",      role: "Jonathan Kent",       img: kevincostner },
    { name: "Diane Lane",         role: "Martha Kent",         img: dianelane },
    { name: "Russell Crowe",      role: "Jor-El",              img: russellcrowe },
    { name: "Laurence Fishburne", role: "Perry White",         img: laurencefishburne },
    { name: "Antje Traue",        role: "Faora-Ul",            img: antjetraue }
  ]
},

superman2025: {
  title: "Superman",
  director: "James Gunn",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2025", "2H 9M", "IMDb 7.1", "PG-13"],
  overview:
    "Superman sets out to reconcile his Kryptonian heritage with the human values of the small-town family that raised him. As he tries to be a symbol of kindness in a cynical world, billionaire Lex Luthor schemes to turn the public and the world against him.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/16dn9tgJh6Vj6AoZCqKupfjc_gagms5Mj/view?usp=sharing",

  accent: "240, 184, 64",
  theme: {
    buttonColor: "#c9232b",
    buttonGlow: "rgba(201, 35, 43, 0.5)",
    lineColor: "#f0b840",
    backHover: "#c9232b",
    castHover: "#5aa9ff",
    cardHover: "#5aa9ff",
    playHover: "#c9232b",
    cautionColor: "#f5c460",
    textColor: "#e2e9f5",
    castRoleColor: "#8ea2c4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(3, 8, 24, 0.92) 0%, rgba(3, 8, 24, 0.3) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 85% 110%, rgba(201, 35, 43, 0.28) 0%, transparent 55%), linear-gradient(160deg, #0f2352 0%, #040918 100%)",
    castBackground: "linear-gradient(180deg, #040918 0%, #0a1535 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a1535 0%, #1a1a4a 60%, #6a1a28 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594639/superman_2025_dtfqp4.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594641/Superman_2025_poster_ayyjsk.jpg",

  trailers: [
    { id: "Ox8ZLF6cGM0", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvT9rPG_HqwtuNIUsQFg0v3Qabcpgn085S1Y1Z1YbFNA&s=10" },
    { id: "uhUht6vAsMY", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqm-EfXnlA-JgoW5eq2WO4IG1kRP6qCPQiiD_qumjhOA&s=10" },
    { id: "rcPjHgpaG_s", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuM3UmJnyn4CLDy0t77hSQiLOsfKbKZtAbM2x_fU7Tiw&s=10" }
  ],

  cast: [
    { name: "David Corenswet",  role: "Clark Kent / Superman",       img: davidcorenswet },
    { name: "Rachel Brosnahan", role: "Lois Lane",                   img: rachelbrosnahan },
    { name: "Nicholas Hoult",   role: "Lex Luthor",                  img: nicholashoult },
    { name: "Edi Gathegi",      role: "Mister Terrific",             img: edigathegi },
    { name: "Anthony Carrigan", role: "Metamorpho",                  img: anthonycarrigan },
    { name: "Nathan Fillion",   role: "Guy Gardner / Green Lantern", img: nathanfillion },
    { name: "Isabela Merced",   role: "Hawkgirl",                    img: isabelamerced },
    { name: "Skyler Gisondo",   role: "Jimmy Olsen",                 img: skylergisondo }
  ]
},


joker: {
  title: "Joker",
  director: "Todd Phillips",
  genres: ["Crime", "Drama", "Thriller"],
  pills: ["2019", "2H 2M", "IMDb 8.4", "R"],
  overview:
    "Arthur Fleck, a failed clown living with his mother in a crumbling Gotham, is ignored and mocked by the city around him. As his life unravels, he slips into madness and becomes the face of a violent uprising.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1b9ckfQ55pKmIFTya1duugbs0ec1WHC6t/view?usp=sharing",

  accent: "200, 16, 46",
  theme: {
    buttonColor: "#b3141b",
    buttonGlow: "rgba(200, 16, 46, 0.55)",
    lineColor: "#d9b43a",
    backHover: "#b3141b",
    castHover: "#2f7fb8",
    cardHover: "#2f7fb8",
    playHover: "#b3141b",
    cautionColor: "#e8c04a",
    textColor: "#e4e2e8",
    castRoleColor: "#9a98a6",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 7, 16, 0.93) 0%, rgba(6, 7, 16, 0.35) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 85% 110%, rgba(200, 16, 46, 0.3) 0%, transparent 55%), linear-gradient(160deg, #141629 0%, #05060d 100%)",
    castBackground: "linear-gradient(180deg, #05060d 0%, #12162a 100%)",
    reviewsBackground: "linear-gradient(180deg, #12162a 0%, #1c1220 60%, #4a0d18 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591869/joker_eroxye.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591857/j_vs1l4v.jpg",

  trailers: [
    { id: "rgrWXTz_8eU", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7ab2yP0Bpi7S-3FxYSdJH6TMnw1rNgkfunBiwegcubA&s=10" },
    { id: "zAGVQLHvwOY", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM1NdxiBzYmwTo0188iJWI1_JmjHSkslyJuX8V_-l7hg&s=10" },
    { id: "WbliHNs4q14", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7jYoNPAPANYsaormh5Kpty6-khSiKJRIAQTEFyILRRg&s=10" }
  ],

  cast: [
    { name: "Joaquin Phoenix", role: "Arthur Fleck / Joker",  img: joaquinphoenix },
    { name: "Robert De Niro",  role: "Murray Franklin",       img: robertdeniro },
    { name: "Zazie Beetz",     role: "Sophie Dumond",         img: zaziebeetz },
    { name: "Frances Conroy",  role: "Penny Fleck",           img: francesconroy },
    { name: "Brett Cullen",    role: "Thomas Wayne",          img: brettcullen },
    { name: "Shea Whigham",    role: "Detective Burke",       img: sheawhigham },
    { name: "Bill Camp",       role: "Detective Garrity",     img: billcamp },
    { name: "Glenn Fleshler",  role: "Randall",               img: glennfleshler }
  ]
},

thedarkknight: {
  title: "The Dark Knight",
  director: "Christopher Nolan",
  genres: ["Action", "Crime", "Drama"],
  pills: ["2008", "2H 32M", "IMDb 9.0", "PG-13"],
  overview:
    "When the Joker, a criminal mastermind, begins to wreak havoc on Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice. Together with Lt. Gordon and district attorney Harvey Dent, he sets out to dismantle the city's organized crime.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1CF3fOpS29f7YzwB35xgGt9QYPx5vrcfR/view?usp=sharing",

  accent: "58, 123, 213",
  theme: {
    buttonColor: "#2c5fa8",
    buttonGlow: "rgba(58, 123, 213, 0.55)",
    lineColor: "#f08a24",
    backHover: "#2c5fa8",
    castHover: "#f08a24",
    cardHover: "#f08a24",
    playHover: "#2c5fa8",
    cautionColor: "#f5a04a",
    textColor: "#dde5f0",
    castRoleColor: "#8d9ab0",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(3, 7, 16, 0.94) 0%, rgba(3, 7, 16, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 90% 110%, rgba(240, 138, 36, 0.28) 0%, transparent 55%), linear-gradient(160deg, #0e1f3a 0%, #03060d 100%)",
    castBackground: "linear-gradient(180deg, #03060d 0%, #0b1730 100%)",
    reviewsBackground: "linear-gradient(180deg, #0b1730 0%, #14213a 60%, #5a2a0c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594760/the_dark_knight_sylvpi.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591736/the_dark_knight_poster_ttkygq.jpg",

  trailers: [
    { id: "EXeTwQWrcwY", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5a-vuvSYeFpauuba06C9Z-oHH1iSOooZTfQa2GUSAoA&s=10" },
    { id: "kmJLuwP3MbY", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC2somi-4uRC_B0mZkw-64v-VOLlTd8lYX-IUPSVMJ9A&s=10" },
    { id: "lNLmk7CPtOw", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfO01t9qpJ-iFv1enp5sAxRpEhLkDnrZewyrnwLWgpQquf-frXwuR_H3vb&s=10" }
  ],

  cast: [
    { name: "Christian Bale",    role: "Bruce Wayne / Batman",  img: christianbale },
    { name: "Heath Ledger",      role: "Joker",                 img: heathledger },
    { name: "Aaron Eckhart",     role: "Harvey Dent / Two-Face", img: aaroneckhart },
    { name: "Michael Caine",     role: "Alfred Pennyworth",     img: michaelcaine },
    { name: "Maggie Gyllenhaal", role: "Rachel Dawes",          img: maggiegyllenhaal },
    { name: "Gary Oldman",       role: "Lt. James Gordon",      img: garyoldman },
    { name: "Morgan Freeman",    role: "Lucius Fox",            img: morganfreeman },
    { name: "Eric Roberts",      role: "Salvatore Maroni",      img: ericroberts }
  ]
},

blackberry: {
  title: "BlackBerry",
  director: "Matt Johnson",
  genres: ["Biography", "Comedy", "Drama"],
  pills: ["2023", "2H 1M", "IMDb 7.5", "R"],
  overview:
    "The rise and fall of the world's first smartphone. Two nerdy dreamers, Mike Lazaridis and Doug Fregin, team up with a ruthless businessman, Jim Balsillie, to turn the BlackBerry into a global phenomenon, until the iPhone changes everything.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/16UtwfNKR2OMVUKf6slq9Zk2XgtjwESDh/view?usp=sharing",

  accent: "0, 170, 190",
  theme: {
    buttonColor: "#0a9fb3",
    buttonGlow: "rgba(0, 190, 210, 0.55)",
    lineColor: "#f0a81c",
    backHover: "#0a9fb3",
    castHover: "#f0a81c",
    cardHover: "#f0a81c",
    playHover: "#0a9fb3",
    cautionColor: "#f0b83c",
    textColor: "#dfeaf0",
    castRoleColor: "#8fa8b4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 10, 26, 0.94) 0%, rgba(2, 10, 26, 0.35) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 90% 110%, rgba(0, 190, 210, 0.3) 0%, transparent 55%), linear-gradient(160deg, #06213a 0%, #020a18 100%)",
    castBackground: "linear-gradient(180deg, #020a18 0%, #082a3c 100%)",
    reviewsBackground: "linear-gradient(180deg, #082a3c 0%, #1c2730 60%, #4a3410 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794590993/blackberry_jtvr9u.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594307/blackberry_poster_whrws9.jpg",

  trailers: [
    { id: "d0oskTqbi0I", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfqV2eQ-8sreyQLjFo72VNDkHd9VlkjArYACuga8Z4Pg&s=10" },
    { id: "S1cAlL78NTs", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR38jRF_xX6NJe0006Q10fS3-n01b5_FDMh3jToca93Jw&s=10" },
    { id: "DosL_a7V_bQ", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsx76AAqN9WnxYF7F_D8CSfhD3uUAsrXw9AzV0ucjjPw&s=10" }
  ],

  cast: [
    { name: "Jay Baruchel",    role: "Mike Lazaridis",  img: jaybaruchel },
    { name: "Glenn Howerton",  role: "Jim Balsillie",   img: glennhowerton },
    { name: "Matt Johnson",    role: "Doug Fregin",     img: mattjohnson },
    { name: "Rich Sommer",     role: "Paul Stannos",    img: richsommer },
    { name: "Michael Ironside", role: "Charles Purdy",  img: michaelironside },
    { name: "Saul Rubinek",    role: "Carl Yankowski",  img: saulrubinek },
    { name: "Cary Elwes",      role: "Rick Brock",      img: caryelwes },
    { name: "SungWon Cho",     role: "Lee",             img: sungwoncho }
  ]
},

luca: {
  title: "Luca",
  director: "Enrico Casarosa",
  genres: ["Animation", "Adventure", "Comedy", "Family"],
  pills: ["2021", "1H 35M", "IMDb 7.4", "PG"],
  overview:
    "On the Italian Riviera, a young boy named Luca spends his days with a new friend, Alberto, exploring the sunny seaside town of Portorosso. But they share a secret: they are sea monsters from another world, hiding beneath the surface.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1d4IMkCNVM9z8ciJLoWgViZU-oPAqDVVa/view?usp=sharing",

  accent: "30, 144, 220",
  theme: {
    buttonColor: "#1b8fd6",
    buttonGlow: "rgba(40, 160, 235, 0.55)",
    lineColor: "#ff7a45",
    backHover: "#1b8fd6",
    castHover: "#2bb39a",
    cardHover: "#ff7a45",
    playHover: "#2bb39a",
    cautionColor: "#ffb347",
    textColor: "#eaf6ff",
    castRoleColor: "#9cc4dd",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 30, 60, 0.92) 0%, rgba(4, 30, 60, 0.3) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 90% 110%, rgba(255, 122, 69, 0.26) 0%, transparent 55%), linear-gradient(160deg, #0b4a82 0%, #041c38 100%)",
    castBackground: "linear-gradient(180deg, #041c38 0%, #0a3d6b 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a3d6b 0%, #0e5a7a 60%, #5a2e2a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594460/luca_au387l.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594461/luca_poster_gwx4uy.jpg",

  trailers: [
    { id: "mYfJxlgR2jw", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyc_56w92K-SpWTE1xfXupd5oVI_Kzz66z1qSqPtRHyA&s=10" },
    { id: "0hgHY9k-44U", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuBwd7lxkfyT0eNj7sNo5mPpjigIx3AWp8hfVJFIicZg&s=10" },
    { id: "BxmSOTHVE8g", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvcU8qxs3rOvc2GAvSj8nqCaP0cV9gez4ziwlEW81O0w&s=10" }
  ],

  cast: [
    { name: "Jacob Tremblay",     role: "Luca Paguro (voice)",       img: jacobtremblay },
    { name: "Jack Dylan Grazer",  role: "Alberto Scorfano (voice)",  img: jackdylangrazer },
    { name: "Emma Berman",        role: "Giulia Marcovaldo (voice)", img: emmaberman },
    { name: "Marco Barricelli",   role: "Massimo Marcovaldo (voice)", img: marcobarricelli },
    { name: "Maya Rudolph",       role: "Daniela Paguro (voice)",    img: mayarudolph },
    { name: "Jim Gaffigan",       role: "Lorenzo Paguro (voice)",    img: jimgaffigan },
    { name: "Saverio Raimondo",   role: "Ercole Visconti (voice)",   img: saverioraimondo },
    { name: "Sacha Baron Cohen",  role: "Uncle Ugo (voice)",         img: sachabaroncohen }
  ]
},

thesocialnetwork: {
  title: "The Social Network",
  director: "David Fincher",
  genres: ["Biography", "Drama"],
  pills: ["2010", "2H 0M", "IMDb 7.8", "PG-13"],
  overview:
    "As Harvard student Mark Zuckerberg creates the social networking site that would become Facebook, he is sued by the twins who claimed he stole their idea, and by the co-founder who was later squeezed out of the business.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1uOczrytvN99uuTCy_Fe1ruzqEFopE-Hj/view?usp=sharing",

  accent: "74, 122, 156",
  theme: {
    buttonColor: "#3f6f94",
    buttonGlow: "rgba(74, 122, 156, 0.55)",
    lineColor: "#d9a55a",
    backHover: "#3f6f94",
    castHover: "#d9a55a",
    cardHover: "#d9a55a",
    playHover: "#3f6f94",
    cautionColor: "#e0b36a",
    textColor: "#e3e6e8",
    castRoleColor: "#97a3ab",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 8, 6, 0.94) 0%, rgba(10, 8, 6, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 90% 110%, rgba(217, 165, 90, 0.24) 0%, transparent 55%), linear-gradient(160deg, #1a2430 0%, #0a0806 100%)",
    castBackground: "linear-gradient(180deg, #0a0806 0%, #16202a 100%)",
    reviewsBackground: "linear-gradient(180deg, #16202a 0%, #241c14 60%, #4a3418 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594740/thesocialnetwork_pujwf8.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594752/thesocialnetwork_poster_z7uvgf.jpg",

  trailers: [
    { id: "lB95KLmpLR4", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmi1xAiS9LDlQYrTJ64PDIgEvGLAyqwOOfsPZxB_o1IA&s" },
    { id: "iJCSRxzPfXI", alt: "Trailer Clip 2",   thumb: "https://i.ytimg.com/vi/iipJ4yv0-D4/maxresdefault.jpg" },
    { id: "tjMGuJMIgwM", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq8yA6myleIOoBau0iHoBygK5UsILnIUhoN4GOrdrVSA&s=10" }
  ],

  cast: [
    { name: "Jesse Eisenberg",   role: "Mark Zuckerberg",     img: jesseeisenberg },
    { name: "Andrew Garfield",   role: "Eduardo Saverin",     img: andrewgarfield},
    { name: "Justin Timberlake", role: "Sean Parker",         img: justintimberlake },
    { name: "Armie Hammer",      role: "Cameron / Tyler Winklevoss", img: armiehammer },
    { name: "Max Minghella",     role: "Divya Narendra",      img: maxminghella },
    { name: "Rooney Mara",       role: "Erica Albright",      img: rooneymara },
    { name: "Joseph Mazzello",   role: "Dustin Moskovitz",    img: josephmazzello },
    { name: "Brenda Song",       role: "Christy Lee",         img: brendasong }
  ]
},

prisoners: {
  title: "Prisoners",
  director: "Denis Villeneuve",
  genres: ["Crime", "Drama", "Mystery", "Thriller"],
  pills: ["2013", "2H 33M", "IMDb 8.1", "R"],
  overview:
    "When Keller Dover's daughter and her friend go missing, he takes matters into his own hands as the police pursue multiple leads and the pressure mounts. Detective Loki races against time while Dover's desperation pushes him toward the unthinkable.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/16yi55CdSoj1pU6XX1FbGMZcgpnkXB0Vx/view?usp=sharing",

  accent: "120, 142, 164",
  theme: {
    buttonColor: "#5b6e80",
    buttonGlow: "rgba(130, 152, 174, 0.5)",
    lineColor: "#9fb2c4",
    backHover: "#5b6e80",
    castHover: "#9fb2c4",
    cardHover: "#9fb2c4",
    playHover: "#7d93a8",
    cautionColor: "#c9a86a",
    textColor: "#d6dde3",
    castRoleColor: "#8795a1",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 90% 110%, rgba(110, 135, 160, 0.22) 0%, transparent 55%), linear-gradient(160deg, #141c24 0%, #020304 100%)",
    castBackground: "linear-gradient(180deg, #020304 0%, #0f161d 100%)",
    reviewsBackground: "linear-gradient(180deg, #0f161d 0%, #161e26 60%, #26323d 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591746/prisoners_ths0z2.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594507/prisoners_poster_mswnlu.jpg",

  trailers: [
    { id: "bpXfcTF6iVk", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVSP0uXi0vPemAmsukWn40RKyVFqRAKy3Ak6h0atd0Jw&s=10" },
    { id: "1kWeHtI63jc", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSuyD6HFHt2baOxXyqhYE23EE6Ki0Y5gY69ZL93ofq8g&s=10" },
    { id: "xCyzdQ8kqis", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1tCLRiMHMZuP5QiXJ1UzBSQDEdEyRMwQhCPb4s2GkwQ&s=10" }
  ],

  cast: [
    { name: "Hugh Jackman",     role: "Keller Dover",       img: hughjackman },
    { name: "Jake Gyllenhaal",  role: "Detective Loki",     img: jakegyllenhaal },
    { name: "Viola Davis",      role: "Nancy Birch",        img: violadavis },
    { name: "Maria Bello",      role: "Grace Dover",        img: mariabello },
    { name: "Terrence Howard",  role: "Franklin Birch",     img: terrencehoward },
    { name: "Melissa Leo",      role: "Holly Jones",        img: melissaleo },
    { name: "Paul Dano",        role: "Alex Jones",         img: pauldano },
    { name: "Dylan Minnette",   role: "Ralph Dover",        img: dylanminnette }
  ]
},

freeguy: {
  title: "Free Guy",
  director: "Shawn Levy",
  genres: ["Action", "Comedy", "Sci-Fi"],
  pills: ["2021", "1H 55M", "IMDb 7.1", "PG-13"],
  overview:
    "A bank teller named Guy discovers he is actually a background character in an open-world video game. When he decides to become the hero of his own story, he sets out to save his city before the game shuts down for good.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1Og_RD1ZeTN6HSx96O-z55FGKDN4T9Vv8/view?usp=sharing",

  accent: "36, 150, 236",
  theme: {
    buttonColor: "#1f8fe8",
    buttonGlow: "rgba(40, 156, 240, 0.55)",
    lineColor: "#ff8a1f",
    backHover: "#1f8fe8",
    castHover: "#ff8a1f",
    cardHover: "#ff8a1f",
    playHover: "#ff8a1f",
    cautionColor: "#ffb04a",
    textColor: "#eef4fa",
    castRoleColor: "#9db4c8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 16, 32, 0.93) 0%, rgba(6, 16, 32, 0.35) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(255, 138, 31, 0.3) 0%, transparent 55%), linear-gradient(160deg, #0f3a66 0%, #060f1e 100%)",
    castBackground: "linear-gradient(180deg, #060f1e 0%, #0d2a4a 100%)",
    reviewsBackground: "linear-gradient(180deg, #0d2a4a 0%, #1a2f4a 60%, #6a3210 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591579/free_guy_iarmcc.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591539/free_guy_poster_igxjaj.jpg",

  trailers: [
    { id: "X2m-08cOAbc", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-zRq1I5uvZqXJWbTtA4OSc9eXU7bujK9Te3QxjTPkug&s=10" },
    { id: "EXp0hNvZog0", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxL51JlSOALA6vy3ikUidxX6qmniBGrXoG2F-vyGxGzQ&s=10" },
    { id: "xnCQO-0OIt0", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK-4IduPYj50FvWfsItEn6zNZ8VhLnA_ELuWm7x1U6sE2Algve8Jn_orkO&s=10" }
  ],

  cast: [
    { name: "Ryan Reynolds",     role: "Guy",                    img: ryanreynolds },
    { name: "Jodie Comer",       role: "Millie / Molotov Girl",  img: jodiecomer },
    { name: "Joe Keery",         role: "Walter 'Keys' McKeys",   img: joekeery },
    { name: "Lil Rel Howery",    role: "Buddy",                  img: lilrelhowery },
    { name: "Utkarsh Ambudkar",  role: "Mouser",                 img: utkarshambudkar },
    { name: "Taika Waititi",     role: "Antwan",                 img: taikawaititi },
    { name: "Channing Tatum",    role: "Revenjamin Buttons",     img: channingtatum }
  ]
},

thewolfofwallstreet: {
  title: "The Wolf of Wall Street",
  director: "Martin Scorsese",
  genres: ["Biography", "Comedy", "Crime", "Drama"],
  pills: ["2013", "3H 0M", "IMDb 8.2", "R"],
  rating: "18+",
  overview:
    "Based on the true story of Jordan Belfort, from his rise to a wealthy stock-broker living the high life to his fall involving crime, corruption and the federal government.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1-unv2bI8FkRXRSa64BznQGHoKkCnCD0Z/view?usp=sharing",

  accent: "240, 184, 20",
  theme: {
    buttonColor: "#e5a912",
    buttonGlow: "rgba(244, 190, 30, 0.55)",
    lineColor: "#f4c20d",
    backHover: "#e5a912",
    castHover: "#7d93c4",
    cardHover: "#f4c20d",
    playHover: "#e5a912",
    cautionColor: "#f4c20d",
    textColor: "#e8e8ea",
    castRoleColor: "#9a9ca6",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 9, 14, 0.94) 0%, rgba(8, 9, 14, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(244, 194, 13, 0.24) 0%, transparent 55%), linear-gradient(160deg, #232833 0%, #07080c 100%)",
    castBackground: "linear-gradient(180deg, #07080c 0%, #161a24 100%)",
    reviewsBackground: "linear-gradient(180deg, #161a24 0%, #26241a 60%, #5a4608 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594721/the_wolf_of_wall_street_w25vde.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594717/the_wolf_of_wall_street_poster_lyb3fh.jpg",

  trailers: [
    { id: "iszwuX1AK6A", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIXYYRC-e8ySOXXlNICtFtORubov2dH5XenZHG-82bdQ&s=10" },
    { id: "fvLT3q1C7tQ", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnxKJUSizyiOIBLLG7N1CtiIAIdW4JlZ3P9nln2QU_MA&s=10" },
    { id: "IAyltL5xo8Q", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6Uh95PUCWH5zh5ldPWyKKo02RWzze_hs7v9BK8XPHZw&s=10" }
  ],

  cast: [
    { name: "Leonardo DiCaprio",   role: "Jordan Belfort",     img: leonardodicaprio },
    { name: "Jonah Hill",          role: "Donnie Azoff",       img: jonahhill },
    { name: "Margot Robbie",       role: "Naomi Lapaglia",     img: margotrobbie },
    { name: "Matthew McConaughey", role: "Mark Hanna",         img: matthewmcconaughey },
    { name: "Kyle Chandler",       role: "Agent Patrick Denham", img: kylechandler },
    { name: "Rob Reiner",          role: "Max Belfort",        img: robreiner },
    { name: "Jon Bernthal",        role: "Brad Bodnick",       img: jonbernthal },
    { name: "Jon Favreau",         role: "Manny Riskin",       img: jonfavreau },
    { name: "Jean Dujardin",       role: "Jean-Jacques Saurel", img: jeandujardin }
  ]
},


it: {
  title: "IT",
  director: "Andy Muschietti",
  genres: ["Horror", "Thriller"],
  pills: ["2017", "2H 15M", "IMDb 7.3", "R"],
  overview:
    "In the town of Derry, seven bullied kids who call themselves the Losers' Club band together to face an ancient evil that takes the shape of a dancing clown. As children keep disappearing, they must confront their deepest fears to stop it.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "",

  accent: "214, 28, 44",
  theme: {
    buttonColor: "#c8182b",
    buttonGlow: "rgba(214, 28, 44, 0.6)",
    lineColor: "#f2c81c",
    backHover: "#c8182b",
    castHover: "#f2c81c",
    cardHover: "#f2c81c",
    playHover: "#c8182b",
    cautionColor: "#f2c81c",
    textColor: "#e6e2e2",
    castRoleColor: "#9d9494",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 3, 4, 0.95) 0%, rgba(4, 3, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(214, 28, 44, 0.32) 0%, transparent 55%), linear-gradient(160deg, #1c1114 0%, #050304 100%)",
    castBackground: "linear-gradient(180deg, #050304 0%, #170d10 100%)",
    reviewsBackground: "linear-gradient(180deg, #170d10 0%, #2a0d12 60%, #5c0f18 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594446/it_kpnzzv.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594440/it_chapter_1_poster_xhr0eg.jpg",

  trailers: [
    { id: "xKJmEC5ieOk", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpnCkBiP179rKXGJqx2VepCyqrsu-CfSSJ9XM5EE39Gw&s=10" },
    { id: "FnCdOQsX5kc", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxcXzsRDDwJVvRHrMl1nNGcZDekeFTAcy3XP7KBH1jVA&s=10" },
    { id: "WzZjjkcNaLY", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT-osr9UrgXZ4ZnjmhsIw-E2BlrurUucpIcG06u9Sa1w&s=10" }
  ],

  cast: [
    { name: "Bill Skarsgård",   role: "Pennywise",          img: billskarsgard },
    { name: "Jaeden Martell",   role: "Bill Denbrough",     img: jaedenmartell },
    { name: "Jeremy Ray Taylor", role: "Ben Hanscom",       img: jeremyraytaylor },
    { name: "Sophia Lillis",    role: "Beverly Marsh",      img: sophialillis },
    { name: "Finn Wolfhard",    role: "Richie Tozier",      img: finnwolfhard },
    { name: "Wyatt Oleff",      role: "Stanley Uris",       img: wyattoleff },
    { name: "Chosen Jacobs",    role: "Mike Hanlon",        img: chosenjacobs },
    { name: "Jack Dylan Grazer", role: "Eddie Kaspbrak",    img: jackdylangrazer }
  ]
},

itchaptertwo: {
  title: "IT Chapter Two",
  director: "Andy Muschietti",
  genres: ["Horror", "Fantasy", "Mystery"],
  pills: ["2019", "2H 49M", "IMDb 6.5", "R"],
  overview:
    "Twenty-seven years after their first battle, the Losers' Club has grown up and moved away. When Mike Hanlon calls them home to Derry, they must face Pennywise once more and finish what they started as children.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1oXp03OS-ma3Ob4y_LZYDyZZr2Jneng_u/view?usp=sharing",

  accent: "226, 24, 24",
  theme: {
    buttonColor: "#d41a1a",
    buttonGlow: "rgba(236, 30, 30, 0.6)",
    lineColor: "#f0a42a",
    backHover: "#d41a1a",
    castHover: "#f0a42a",
    cardHover: "#f0a42a",
    playHover: "#d41a1a",
    cautionColor: "#f4b650",
    textColor: "#f1e8e8",
    castRoleColor: "#c49a9a",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(26, 2, 4, 0.94) 0%, rgba(26, 2, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 164, 42, 0.22) 0%, transparent 55%), linear-gradient(160deg, #5a0709 0%, #120204 100%)",
    castBackground: "linear-gradient(180deg, #120204 0%, #3a0609 100%)",
    reviewsBackground: "linear-gradient(180deg, #3a0609 0%, #5a0a0c 60%, #8a1012 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591662/it_chapter_2_v5h37n.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591537/it_chapter_2_poster_ipezos.jpg",

  trailers: [
    { id: "bKL1ImsN-DU", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7akZByL-h-t3KnB61dHveu1ytHPL7_f_aUPcCsSzh9g&s=10" },
    { id: "xhJ5P7Up3jA", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYu0w8c93PthFPeuUHjcdS-aKXVKuQMJ22O5wD16nwkg&s=10" },
    { id: "MBphqpK95Zg", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN43sjk2EaKihgT1NolgBxMa60ufqVBCPckfE8awaOmw&s=10" }
  ],

  cast: [
    { name: "Jessica Chastain", role: "Beverly Marsh (adult)",  img: jessicachastain },
    { name: "James McAvoy",     role: "Bill Denbrough (adult)", img: jamesmcavoy },
    { name: "Bill Hader",       role: "Richie Tozier (adult)",  img: billhader },
    { name: "Isaiah Mustafa",   role: "Mike Hanlon (adult)",    img: isaiahmustafa },
    { name: "Jay Ryan",         role: "Ben Hanscom (adult)",    img: jayryan },
    { name: "James Ransone",    role: "Eddie Kaspbrak (adult)", img: jamesransone },
    { name: "Andy Bean",        role: "Stanley Uris (adult)",   img: andybean },
    { name: "Bill Skarsgård",   role: "Pennywise",              img: billskarsgard }
  ]
},

blackwidow: {
  title: "Black Widow",
  director: "Cate Shortland",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2021", "2H 14M", "IMDb 6.7", "PG-13"],
  overview:
    "Natasha Romanoff confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises. Pursued by a force that will stop at nothing to bring her down, she must reconnect with her old allies, the family she left behind.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1OCb6MYdRyNABR8ss6T7nzZ_UjAKzzjdy/view?usp=sharing",

  accent: "226, 26, 26",
  theme: {
    buttonColor: "#d41a1a",
    buttonGlow: "rgba(236, 30, 30, 0.6)",
    lineColor: "#d9a93c",
    backHover: "#d41a1a",
    castHover: "#d9a93c",
    cardHover: "#d9a93c",
    playHover: "#d41a1a",
    cautionColor: "#e8b94a",
    textColor: "#eeeaea",
    castRoleColor: "#a89a9c",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 2, 3, 0.94) 0%, rgba(8, 2, 3, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(226, 26, 26, 0.32) 0%, transparent 55%), linear-gradient(160deg, #230709 0%, #060203 100%)",
    castBackground: "linear-gradient(180deg, #060203 0%, #1c0709 100%)",
    reviewsBackground: "linear-gradient(180deg, #1c0709 0%, #3a0a0d 60%, #7a1015 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578415/black_widow_nq13zm.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578420/black_widow_poster_nrdg5p.jpg",

  trailers: [
    { id: "ybji16u608U", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPH9cR5EL4DT9tBcnQmrXa5EZLBlBxnScTambruyF1Aw&s=10" },
    { id: "Fp9pNPdNwjI", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz9ny3GpL2qsW9IPScT6KvE2e1EPlFiSsiIN__HIk7Yw&s=10" },
    { id: "Wz8QAoy_rs8", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCtwx5xsUpjGLfb4BxHXKdgPCSvOmW_fqwdKJaak-wGQ&s=10" }
  ],

  cast: [
    { name: "Scarlett Johansson", role: "Natasha Romanoff / Black Widow", img: scarlettjohansson },
    { name: "Florence Pugh",      role: "Yelena Belova",                  img: florencepugh },
    { name: "David Harbour",      role: "Alexei / Red Guardian",          img: davidharbour },
    { name: "Rachel Weisz",       role: "Melina Vostokoff",               img: rachelweisz },
    { name: "O-T Fagbenle",       role: "Mason",                          img: otfagbenle },
    { name: "Olga Kurylenko",     role: "Antonia / Taskmaster",           img: olgakurylenko },
    { name: "Ray Winstone",       role: "Dreykov",                        img: raywinstone },
    { name: "William Hurt",       role: "Thaddeus Ross",                  img: williamhurt }
  ]
},

projecthailmary: {
  title: "Project Hail Mary",
  director: "Phil Lord, Christopher Miller",
  genres: ["Adventure", "Drama", "Sci-Fi"],
  pills: ["2026", "2H 36M", "IMDb —", "PG-13"],
  overview:
    "Science teacher Ryland Grace wakes up alone on a spacecraft with no memory of who he is or why he is there. As his memory returns, he realizes he is humanity's last hope, sent across the galaxy to stop a crisis that threatens Earth, and he is not as alone as he thinks.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1NOlklIpsMbK5ql389xV0I8my_nozNB5S/view?usp=sharing",

  accent: "42, 150, 168",
  theme: {
    buttonColor: "#238a9c",
    buttonGlow: "rgba(48, 170, 190, 0.55)",
    lineColor: "#f2a63a",
    backHover: "#238a9c",
    castHover: "#f2a63a",
    cardHover: "#f2a63a",
    playHover: "#e0502c",
    cautionColor: "#f4b650",
    textColor: "#e2ecf0",
    castRoleColor: "#8fa8b4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(3, 8, 14, 0.94) 0%, rgba(3, 8, 14, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(242, 166, 58, 0.26) 0%, transparent 55%), linear-gradient(160deg, #0b2a3a 0%, #03070d 100%)",
    castBackground: "linear-gradient(180deg, #03070d 0%, #0a1f2c 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a1f2c 0%, #14283a 60%, #5a3412 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594561/project_hail_mary_fsccjb.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594510/project_hail_mary_poster_hsfvm8.jpg",

  trailers: [
    { id: "bPDb2Aml5do", alt: "Official Trailer", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_Ax6YdU9xMap7I4il1ecAqsYW_SxMewZcI4RuxRmjKQ&s" },
    { id: "5VYsnngkS_U", alt: "Trailer Clip 2",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQckr0I8ZUdwgybWmksxtxOjGvBRfpQasyOYjtI7Q65qA&s=10" },
    { id: "LDD-4aRtc8M", alt: "Trailer Clip 3",   thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNQ6BYG1BqvnPG2Jl0ZeyljNu49ouLDa0gmKgaMWjL6A&s=10" }
  ],

  cast: [
    { name: "Ryan Gosling",     role: "Ryland Grace",  img: ryangosling },
    { name: "Sandra Hüller",    role: "Eva Stratt",    img: sandrahuller },
    { name: "Lionel Boyce",     role: "DuBois",        img: lionelboyce },
    { name: "Ken Leung",        role: "Yao",           img: kenleung },
    { name: "Milana Vayntrub",  role: "Olesya",        img: milanavayntrub },
    { name: "Priya Kansara",    role: "Xi",            img: priyakansara },
    { name: "James Ortiz",      role: "Rocky (puppeteer)", img: jamesortiz }
  ]
},

ballerina: {
  title: "Ballerina",
  director: "Len Wiseman",
  genres: ["Action", "Crime", "Thriller"],
  pills: ["2025", "2H 5M", "IMDb 7.1", "R"],
  overview:
    "From the world of John Wick. Trained as an assassin in the traditions of the Ruska Roma, Eve Macarro sets out to avenge her father's death. Her hunt for the people behind it leads her through the underworld and into a collision with John Wick himself.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1wuUZhpgjWVp0QwP2DrAInLsF5m6LmO8O/view?usp=sharing",

  accent: "168, 56, 232",
  theme: {
    buttonColor: "#8a2fd6",
    buttonGlow: "rgba(190, 60, 240, 0.6)",
    lineColor: "#ff6a1f",
    backHover: "#8a2fd6",
    castHover: "#ff6a1f",
    cardHover: "#ff6a1f",
    playHover: "#e0359a",
    cautionColor: "#ff9a4a",
    textColor: "#ebe4f4",
    castRoleColor: "#a698bd",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 4, 24, 0.94) 0%, rgba(8, 4, 24, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 90% 110%, rgba(255, 106, 31, 0.26) 0%, transparent 55%), linear-gradient(160deg, #1d0f46 0%, #05030d 100%)",
    castBackground: "linear-gradient(180deg, #05030d 0%, #170c38 100%)",
    reviewsBackground: "linear-gradient(180deg, #170c38 0%, #2a0f3e 60%, #5a1a14 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578159/ballerina_w0hv9n.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578165/ballerina_poster_pd1b7e.jpg",

  trailers: [
    {
        id: "EcsDV0rWEFc",
        alt: "Ballerina Official Trailer",
        thumb: "https://img.youtube.com/vi/EcsDV0rWEFc/maxresdefault.jpg"
    },
    {
        id: "yNN2PoilSp4",
        alt: "Ballerina Official New Trailer",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3R4c1MBIF4sf5gd8Oh5UFVD-dt2WGh1r8QuI6c34d_g&s=10"
    },
       {
        id: "Xwb4vRrEYLk",
        alt: "Ballerina Official Movie Clip - Staircase",
        thumb: "https://img.youtube.com/vi/Xwb4vRrEYLk/hqdefault.jpg"
    }
],
  cast: [
    { name: "Ana de Armas",          role: "Eve Macarro",      img: anadearmas },
    { name: "Keanu Reeves",          role: "John Wick",        img: keanureeves },
    { name: "Anjelica Huston",       role: "The Director",     img: anjelicahuston },
    { name: "Gabriel Byrne",         role: "The Chancellor",   img: gabrielbyrne },
    { name: "Lance Reddick",         role: "Charon",           img: lancereddick },
    { name: "Ian McShane",           role: "Winston",          img: ianmcshane },
    { name: "Norman Reedus",         role: "Daniel Pine",      img: normanreedus },
    { name: "Catalina Sandino Moreno", role: "Nogi",           img: catalinasandinomoreno }
  ]
},
thunderbolts: {
  title: "Thunderbolts*",
  director: "Jake Schreier",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2025", "2H 6M", "IMDb 7.4", "PG-13"],
  overview:
    "After finding themselves ensnared in a death trap, an unconventional team of antiheroes, Yelena Belova, Bucky Barnes, Red Guardian, Ghost, Taskmaster and John Walker, must go on a dangerous mission that forces them to confront the darkest corners of their pasts.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1P8DTJOycJOWcP6U_w95zPi7_vRVbqDbQ/view?usp=sharing",

  accent: "244, 196, 18",
  theme: {
    buttonColor: "#f2c20f",
    buttonGlow: "rgba(250, 204, 24, 0.55)",
    lineColor: "#f2c20f",
    backHover: "#f2c20f",
    castHover: "#f2c20f",
    cardHover: "#f2c20f",
    playHover: "#d9a90a",
    cautionColor: "#f7d24a",
    textColor: "#ece8d6",
    castRoleColor: "#a39c78",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 12, 4, 0.94) 0%, rgba(14, 12, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(244, 196, 18, 0.26) 0%, transparent 55%), linear-gradient(160deg, #2a2610 0%, #0b0a04 100%)",
    castBackground: "linear-gradient(180deg, #0b0a04 0%, #1f1c0a 100%)",
    reviewsBackground: "linear-gradient(180deg, #1f1c0a 0%, #2c2810 60%, #5a4a08 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594798/thunderbolts_gpdoja.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594748/thunderbolts_poster_ldtzrd.jpg",

  trailers: [
    {
        id: "omaiiD4Vs5M",
        alt: "Thunderbolts Official Teaser Trailer",
        thumb: "https://img.youtube.com/vi/omaiiD4Vs5M/hqdefault.jpg"
    },
    {
        id: "-sAOWhvheK8",
        alt: "Thunderbolts Official Final Trailer",
        thumb: "https://img.youtube.com/vi/-sAOWhvheK8/hqdefault.jpg"
    },
    {
        id: "vZvlQObjL8o",
        alt: "Thunderbolts Movie Clip - Something Wrong",
        thumb: "https://img.youtube.com/vi/vZvlQObjL8o/hqdefault.jpg"
    }
],

  cast: [
    { name: "Florence Pugh",          role: "Yelena Belova",                  img: florencepugh },
    { name: "Sebastian Stan",         role: "Bucky Barnes / Winter Soldier",  img: sebastianstan },
    { name: "David Harbour",          role: "Alexei / Red Guardian",          img: davidharbour },
    { name: "Wyatt Russell",          role: "John Walker / U.S. Agent",       img: wyattrussell },
    { name: "Olga Kurylenko",         role: "Antonia / Taskmaster",           img: olgakurylenko },
    { name: "Lewis Pullman",          role: "Bob / Sentry",                   img: lewispullman },
    { name: "Geraldine Viswanathan",  role: "Mel",                            img: geraldineviswanathan },
    { name: "Julia Louis-Dreyfus",    role: "Valentina Allegra de Fontaine",  img: julialouisdreyfus },
    { name: "Hannah John-Kamen",      role: "Ava / Ghost",                    img: hannahjohnkamen }
  ]
},

predatorbadlands: {
  title: "Predator: Badlands",
  director: "Dan Trachtenberg",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2025", "1H 47M", "IMDb 7.5", "PG-13"],
  overview:
    "Cast out by his own clan, a young Predator named Dek travels to the deadliest planet in the galaxy in search of the ultimate adversary. There he finds an unlikely ally, and together they set out to take down a creature that no one has ever been able to kill.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1WC32zdMJT7wPxv7mk_pwbPYUBzcaquPQ/view?usp=sharing",

  accent: "226, 52, 40",
  theme: {
    buttonColor: "#d42f26",
    buttonGlow: "rgba(236, 60, 46, 0.6)",
    lineColor: "#ff4a3a",
    backHover: "#d42f26",
    castHover: "#5fd35f",
    cardHover: "#5fd35f",
    playHover: "#d42f26",
    cautionColor: "#ff7a5a",
    textColor: "#dde8e8",
    castRoleColor: "#8aa5a6",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 10, 12, 0.95) 0%, rgba(2, 10, 12, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(226, 52, 40, 0.28) 0%, transparent 55%), linear-gradient(160deg, #0f2a2c 0%, #030a0b 100%)",
    castBackground: "linear-gradient(180deg, #030a0b 0%, #0b2022 100%)",
    reviewsBackground: "linear-gradient(180deg, #0b2022 0%, #14282a 60%, #4a1612 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594522/predator_badlands_u3uqqc.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594503/predator_badlands_poster_ngpdbd.jpg",

 trailers: [
    {
        id: "8NjxYdU7JlM",
        alt: "Predator Badlands Official Teaser",
        thumb: "https://img.youtube.com/vi/8NjxYdU7JlM/hqdefault.jpg"
    },
    {
        id: "43R9l7EkJwE",
        alt: "Predator Badlands Official Trailer",
        thumb: "https://img.youtube.com/vi/43R9l7EkJwE/hqdefault.jpg"
    },
    {
        id: "i8dKccr9OiU",
        alt: "Predator Badlands Movie Clip - Be Brave Brother",
        thumb: "https://img.youtube.com/vi/i8dKccr9OiU/hqdefault.jpg"
    }
],

  cast: [
    { name: "Elle Fanning",                    role: "Thia / Tessa", img: ellefanning },
    { name: "Dimitrius Schuster-Koloamatangi", role: "Dek",          img: dimitriusschusterkoloamatangi }
  ]
},

godzillaminusone: {
  title: "Godzilla Minus One",
  director: "Takashi Yamazaki",
  genres: ["Action", "Drama", "Sci-Fi"],
  pills: ["2023", "2H 4M", "IMDb 7.7", "PG-13"],
  overview:
    "Post-war Japan is at its lowest point when a new crisis emerges in the form of a giant monster, mutated and enlarged by nuclear radiation. Shikishima, a former kamikaze pilot haunted by his past, finds himself drawn into the fight to save a country that has nothing left.",
  language: "Dual Audio (Japanese, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1tlLJlpUTb6F4FevUfT7X8_hZYluBGKOi/view?usp=sharing",

  accent: "47, 143, 224",
  theme: {
    buttonColor: "#2b86d4",
    buttonGlow: "rgba(52, 156, 240, 0.6)",
    lineColor: "#ff8a2a",
    backHover: "#2b86d4",
    castHover: "#ff8a2a",
    cardHover: "#ff8a2a",
    playHover: "#ff8a2a",
    cautionColor: "#ffa24a",
    textColor: "#e0e8e8",
    castRoleColor: "#8ea3a6",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 12, 14, 0.94) 0%, rgba(6, 12, 14, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(255, 138, 42, 0.24) 0%, transparent 55%), linear-gradient(160deg, #1b2c30 0%, #060b0d 100%)",
    castBackground: "linear-gradient(180deg, #060b0d 0%, #142226 100%)",
    reviewsBackground: "linear-gradient(180deg, #142226 0%, #1c2a2c 60%, #5a3010 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591604/godzilla_minus_one_qawncu.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591590/godzilla_minus_one_poster_wklrqk.jpg",

 trailers: [
    {
        id: "YlceGpbGgvE",
        alt: "Godzilla Minus One Official Teaser",
        thumb: "https://img.youtube.com/vi/YlceGpbGgvE/hqdefault.jpg"
    },
    {
        id: "VvSrHIX5a-0",
        alt: "Godzilla Minus One Official Trailer 2",
        thumb: "https://img.youtube.com/vi/VvSrHIX5a-0/hqdefault.jpg"
    },
    {
        id: "jmbQmQ17X3E",
        alt: "Godzilla Minus One Movie Clip - Boat Attack",
        thumb: "https://img.youtube.com/vi/jmbQmQ17X3E/hqdefault.jpg"
    }
],
  cast: [
    { name: "Ryunosuke Kamiki",  role: "Koichi Shikishima",  img: ryunosukekamiki },
    { name: "Minami Hamabe",     role: "Noriko Oishi",       img: minamihamabe },
    { name: "Yuki Yamada",       role: "Shiro Mizushima",    img: yukiyamada },
    { name: "Munetaka Aoki",     role: "Sosaku Tachibana",   img: munetakaaoki },
    { name: "Hidetaka Yoshioka", role: "Kenji Noda",         img: hidetakayoshioka },
    { name: "Sakura Ando",       role: "Sumiko Ota",         img: sakuraando }
  ]
},

spidermanhomecoming: {
  title: "Spider-Man: Homecoming",
  director: "Jon Watts",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2017", "2H 13M", "IMDb 7.4", "PG-13"],
  overview:
    "Peter Parker balances his life as an ordinary high school student in Queens with his superhero alter ego Spider-Man. When a new villain, the Vulture, emerges, Peter must prove that he is more than just a friendly neighborhood hero.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1S4Vwy_YWrwSFNgBHYOxVJGYzPSUsTlZI/view?usp=sharing",

  accent: "224, 36, 44",
  theme: {
    buttonColor: "#d8232a",
    buttonGlow: "rgba(236, 44, 52, 0.58)",
    lineColor: "#f5b400",
    backHover: "#d8232a",
    castHover: "#2f7fd6",
    cardHover: "#f5b400",
    playHover: "#2f7fd6",
    cautionColor: "#f7c63a",
    textColor: "#e8eef8",
    castRoleColor: "#9aaccc",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 12, 30, 0.93) 0%, rgba(4, 12, 30, 0.36) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(224, 36, 44, 0.28) 0%, transparent 55%), linear-gradient(160deg, #0f2f66 0%, #040b1c 100%)",
    castBackground: "linear-gradient(180deg, #040b1c 0%, #0b2250 100%)",
    reviewsBackground: "linear-gradient(180deg, #0b2250 0%, #182a52 60%, #6a1418 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594657/spiderman_homecoming_u7s9s7.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591735/spiderman_homecoming_poster_gxp80b.jpg",

  trailers: [
    {
        id: "rk-dF1lIbIg",
        alt: "Spider-Man Homecoming Official Trailer",
        thumb: "https://img.youtube.com/vi/rk-dF1lIbIg/hqdefault.jpg"
    },
    {
        id: "39udgGPyYMg",
        alt: "Spider-Man Homecoming Official Trailer 2",
        thumb: "https://img.youtube.com/vi/39udgGPyYMg/hqdefault.jpg"
    },
    {
        id: "dR3cjXncoSk",
        alt: "Spider-Man Homecoming Movie Clip",
        thumb: "https://img.youtube.com/vi/8wNgphPi5VM/hqdefault.jpg"
    }
],

  cast: [
    { name: "Tom Holland",       role: "Peter Parker / Spider-Man",  img: tomholland },
    { name: "Michael Keaton",    role: "Adrian Toomes / Vulture",    img: michaelkeaton },
    { name: "Robert Downey Jr.", role: "Tony Stark / Iron Man",      img: robertdowneyjr },
    { name: "Marisa Tomei",      role: "May Parker",                 img: marisatomei },
    { name: "Zendaya",           role: "Michelle",                   img: zendaya },
    { name: "Jacob Batalon",     role: "Ned Leeds",                  img: jacobbatalon },
    { name: "Jon Favreau",       role: "Happy Hogan",                img: jonfavreau },
    { name: "Tony Revolori",     role: "Flash Thompson",             img: tonyrevolori },
    { name: "Laura Harrier",     role: "Liz Allan",                  img: laurenharrier },
    { name: "Bokeem Woodbine",   role: "Herman Schultz / Shocker",   img: bokeemwoodbine }
  ]
},

bloodshot: {
  title: "Bloodshot",
  director: "Dave Wilson",
  genres: ["Action", "Sci-Fi"],
  pills: ["2020", "1H 49M", "IMDb 5.7", "PG-13"],
  overview:
    "Ray Garrison, a slain soldier, is resurrected by a team of scientists. Infused with nanotechnology, he becomes an unstoppable superhuman, but as his memories fade in and out he must discover who he really is and who made him this way.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1_aGqzcVRey_IomcyP6M72D8TAKtqP8ta/view?usp=sharing",

  accent: "230, 42, 42",
  theme: {
    buttonColor: "#dc2a2a",
    buttonGlow: "rgba(240, 52, 52, 0.62)",
    lineColor: "#ff7a2a",
    backHover: "#dc2a2a",
    castHover: "#ff7a2a",
    cardHover: "#ff7a2a",
    playHover: "#4a78a0",
    cautionColor: "#ff9a4a",
    textColor: "#ece6ea",
    castRoleColor: "#a898a4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 4, 10, 0.94) 0%, rgba(14, 4, 10, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(230, 42, 42, 0.3) 0%, transparent 55%), linear-gradient(160deg, #35101a 0%, #08040a 100%)",
    castBackground: "linear-gradient(180deg, #08040a 0%, #260c16 100%)",
    reviewsBackground: "linear-gradient(180deg, #260c16 0%, #2a1822 60%, #6a1418 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591016/bloodshot_ykxxp2.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591017/bloodshot_poster_iph79e.jpg",

trailers: [
    {
        id: "7bdaY6BT_Yk",
        alt: "Bloodshot Official Trailer",
        thumb: "https://img.youtube.com/vi/7bdaY6BT_Yk/hqdefault.jpg"
    },
    {
        id: "0R-qIOGyEcw",
        alt: "Bloodshot International Trailer 2",
        thumb: "https://img.youtube.com/vi/0R-qIOGyEcw/hqdefault.jpg"
    },
    {
        id: "3puiKNZf73o",
        alt: "Bloodshot Movie Clip",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpRRl4zJNZ0SkF3qkCg9XCzPC-RGQx_Gq1jMXdEEmofA&s=10"
    }
],

  cast: [
    { name: "Vin Diesel",      role: "Ray Garrison / Bloodshot", img: vindiesel },
    { name: "Eiza González",   role: "KT",                       img: eizagonzalez },
    { name: "Sam Heughan",     role: "Jimmy Dalton",             img: samheughan },
    { name: "Toby Kebbell",    role: "Martin Axe",               img: tobykebbell },
    { name: "Guy Pearce",      role: "Dr. Emil Harting",         img: guypearce },
    { name: "Lamorne Morris",  role: "Wilfred Wigans",           img: lamornemorris },
    { name: "Talulah Riley",   role: "Gina",                     img: talulahriley }
  ]
},

thedarkknightrises: {
  title: "The Dark Knight Rises",
  director: "Christopher Nolan",
  genres: ["Action", "Drama", "Thriller"],
  pills: ["2012", "2H 44M", "IMDb 8.4", "PG-13"],
  overview:
    "Eight years after the Joker's reign of chaos, Batman is in exile and Gotham has known peace. But when the masked terrorist Bane arrives and Selina Kyle starts her own game, Bruce Wayne must put on the cowl once more to save the city he loves.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1TxwGXIE7XOqoQqux6RdH9ZDDZsmU7Lkp/view?usp=sharing",

  accent: "236, 108, 28",
  theme: {
    buttonColor: "#e0661a",
    buttonGlow: "rgba(244, 122, 36, 0.6)",
    lineColor: "#f5a742",
    backHover: "#e0661a",
    castHover: "#f5a742",
    cardHover: "#f5a742",
    playHover: "#e0661a",
    cautionColor: "#f7b85a",
    textColor: "#e8e4e0",
    castRoleColor: "#a39a92",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 2, 2, 0.95) 0%, rgba(2, 2, 2, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(236, 108, 28, 0.3) 0%, transparent 55%), linear-gradient(160deg, #241812 0%, #040302 100%)",
    castBackground: "linear-gradient(180deg, #040302 0%, #1a110c 100%)",
    reviewsBackground: "linear-gradient(180deg, #1a110c 0%, #281a10 60%, #5a2a0c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591746/the_dark_knight_rises_odbvol.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594681/the_dark_knight_rises_poster_wdcl42.jpg",

 trailers: [
    {
        id: "z5Humz3ONgk",
        alt: "The Dark Knight Rises Official Teaser Trailer",
        thumb: "https://img.youtube.com/vi/z5Humz3ONgk/hqdefault.jpg"
    },
    {
        id: "GokKUqLcvD8",
        alt: "The Dark Knight Rises Official Trailer",
        thumb: "https://img.youtube.com/vi/GokKUqLcvD8/hqdefault.jpg"
    },
    {
        id: "uaT8ipQPmFs",
        alt: "The Dark Knight Rises Movie Clip",
        thumb: "https://img.youtube.com/vi/uaT8ipQPmFs/hqdefault.jpg"
    }
],

  cast: [
    { name: "Christian Bale",         role: "Bruce Wayne / Batman",  img: christianbale },
    { name: "Tom Hardy",              role: "Bane",                  img: tomhardy },
    { name: "Anne Hathaway",          role: "Selina Kyle",           img: annehathaway },
    { name: "Gary Oldman",            role: "Commissioner Gordon",   img: garyoldman },
    { name: "Michael Caine",          role: "Alfred Pennyworth",     img: michaelcaine },
    { name: "Morgan Freeman",         role: "Lucius Fox",            img: morganfreeman },
    { name: "Joseph Gordon-Levitt",   role: "John Blake",            img: josephgordonlevitt },
    { name: "Marion Cotillard",       role: "Miranda Tate",          img: marioncotillard }
  ]
},

johnwick: {
  title: "John Wick",
  director: "Chad Stahelski",
  genres: ["Action", "Crime", "Thriller"],
  pills: ["2014", "1H 41M", "IMDb 7.4", "R"],
  rating: "18+",
  overview:
    "An ex-hitman comes out of retirement to track down the gangsters who took everything from him. With New York City as his bullet-riddled playground, John Wick will not rest until he has avenged the loss of his dog, his car and his peace.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "",

  accent: "36, 170, 160",
  theme: {
    buttonColor: "#1f9e90",
    buttonGlow: "rgba(40, 190, 176, 0.55)",
    lineColor: "#5ad0e0",
    backHover: "#1f9e90",
    castHover: "#5ad0e0",
    cardHover: "#5ad0e0",
    playHover: "#3f7fd0",
    cautionColor: "#8fe0e8",
    textColor: "#dfeaee",
    castRoleColor: "#8aa6b0",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(3, 9, 18, 0.94) 0%, rgba(3, 9, 18, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(36, 170, 160, 0.26) 0%, transparent 55%), linear-gradient(160deg, #0d2a36 0%, #03080e 100%)",
    castBackground: "linear-gradient(180deg, #03080e 0%, #0a1f2c 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a1f2c 0%, #0f2a38 60%, #14424a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591854/john_wick_hiui1j.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591871/john_wick_poster_tnhdr0.jpg",

 trailers: [
    {
        id: "2AUmvWm5ZDQ",
        alt: "John Wick Official Trailer",
        thumb: "https://img.youtube.com/vi/2AUmvWm5ZDQ/hqdefault.jpg"
    },
    {
        id: "G1ahaiEni3E",
        alt: "John Wick Final Trailer - He's Back",
        thumb: "https://img.youtube.com/vi/G1ahaiEni3E/hqdefault.jpg"
    },
    {
        id: "E6mqatQYksY",
        alt: "John Wick Red Circle Club Fight - Movie Clip",
        thumb: "https://img.youtube.com/vi/E6mqatQYksY/hqdefault.jpg"
    }
],

  cast: [
    { name: "Keanu Reeves",      role: "John Wick",       img: keanureeves },
    { name: "Michael Nyqvist",   role: "Viggo Tarasov",   img: michaelnyqvist },
    { name: "Alfie Allen",       role: "Iosef Tarasov",   img: alfieallen },
    { name: "Willem Dafoe",      role: "Marcus",          img: willemdafoe },
    { name: "Dean Winters",      role: "Avi",             img: deanwinters },
    { name: "Adrianne Palicki",  role: "Ms. Perkins",     img: adriannepalicki },
    { name: "Bridget Moynahan",  role: "Helen Wick",      img: bridgetmoynahan },
    { name: "Ian McShane",       role: "Winston",         img: ianmcshane },
    { name: "John Leguizamo",    role: "Aurelio",         img: johnleguizamo }
  ]
},

johnwick2: {
  title: "John Wick: Chapter 2",
  director: "Chad Stahelski",
  genres: ["Action", "Crime", "Thriller"],
  pills: ["2017", "2H 2M", "IMDb 7.4", "R"],
  rating: "18+",
  overview:
    "After returning to the criminal underworld to repay a debt, John Wick discovers that a large bounty has been put on his life. He must fight his way through the world's most dangerous assassins to survive.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1BTcCUn9FEfjgDd8dU48YXMV8yGg09gPZ/view?usp=sharing",

  accent: "42, 176, 232",
  theme: {
    buttonColor: "#27a8e0",
    buttonGlow: "rgba(46, 184, 240, 0.55)",
    lineColor: "#e83a24",
    backHover: "#27a8e0",
    castHover: "#e83a24",
    cardHover: "#e83a24",
    playHover: "#e83a24",
    cautionColor: "#ff6a4a",
    textColor: "#e6ebf0",
    castRoleColor: "#98a4b2",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 3, 6, 0.95) 0%, rgba(2, 3, 6, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 58, 36, 0.24) 0%, transparent 55%), linear-gradient(160deg, #14182c 0%, #030408 100%)",
    castBackground: "linear-gradient(180deg, #030408 0%, #101428 100%)",
    reviewsBackground: "linear-gradient(180deg, #101428 0%, #1a1a30 60%, #5a1612 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591852/john_wick_2_bywr7w.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594447/john_wick_2_poster_pofiif.jpg",

 trailers: [
    {
        id: "ChpLV9AMqm4",
        alt: "John Wick Chapter 2 Official Trailer",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKEVB6lnwRMTbzps9l6aNplIQlmHtK69ZpQKrl32qURQ&s=10"
    },
    {
        id: "nMqETeQrgqU",
        alt: "John Wick Chapter 2 Official Teaser",
        thumb: "https://img.youtube.com/vi/nMqETeQrgqU/hqdefault.jpg"
    },
    {
        id: "Ct-zGV4TgKY",
        alt: "John Wick Chapter 2 - With a Pencil Movie Clip",
        thumb: "https://img.youtube.com/vi/Ct-zGV4TgKY/hqdefault.jpg"
    }
],

  cast: [
    { name: "Keanu Reeves",         role: "John Wick",           img: keanureeves },
    { name: "Riccardo Scamarcio",   role: "Santino D'Antonio",   img: riccardoscamarcio },
    { name: "Ruby Rose",            role: "Ares",                img: rubyrose },
    { name: "Common",               role: "Cassian",             img: common },
    { name: "Laurence Fishburne",   role: "The Bowery King",     img: laurencefishburne },
    { name: "Ian McShane",          role: "Winston",             img: ianmcshane },
    { name: "Lance Reddick",        role: "Charon",              img: lancereddick },
    { name: "Franco Nero",          role: "Julius",              img: franconero },
    { name: "Peter Stormare",       role: "Abram Tarasov",       img: peterstormare },
    { name: "John Leguizamo",       role: "Aurelio",             img: johnleguizamo }
  ]
},

johnwick3: {
  title: "John Wick: Chapter 3 - Parabellum",
  director: "Chad Stahelski",
  genres: ["Action", "Crime", "Thriller"],
  pills: ["2019", "2H 11M", "IMDb 7.4", "R"],
  rating: "18+",
  overview:
    "John Wick is on the run after killing a member of the international assassins' guild, and with a 14 million dollar price tag on his head, he is the target of hit men and women everywhere. He must call in every favor he has left to survive.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1slTUwOKRMMXIqUzGzs5dQphyUfeB8nSi/view?usp=sharing",

  accent: "122, 72, 232",
  theme: {
    buttonColor: "#7240de",
    buttonGlow: "rgba(130, 84, 244, 0.6)",
    lineColor: "#29d3f0",
    backHover: "#7240de",
    castHover: "#ff3f9a",
    cardHover: "#29d3f0",
    playHover: "#ff3f9a",
    cautionColor: "#ff7ab4",
    textColor: "#e8e6f8",
    castRoleColor: "#a39cc8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 3, 22, 0.94) 0%, rgba(6, 3, 22, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(255, 63, 154, 0.26) 0%, transparent 55%), linear-gradient(160deg, #1c1250 0%, #04020e 100%)",
    castBackground: "linear-gradient(180deg, #04020e 0%, #170f46 100%)",
    reviewsBackground: "linear-gradient(180deg, #170f46 0%, #261246 60%, #6a1a4a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591713/john_wick_3_guen1p.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591879/john_wick_3_poster_ckccsy.jpg",

 trailers: [
    {
        id: "BrWJ9LG_occ",
        alt: "John Wick Chapter 3 Official Teaser",
        thumb: "https://img.youtube.com/vi/BrWJ9LG_occ/hqdefault.jpg"
    },
    {
        id: "M7XM597XO94",
        alt: "John Wick Chapter 3 Official Trailer",
        thumb: "https://img.youtube.com/vi/M7XM597XO94/hqdefault.jpg"
    },
    {
        id: "Sw4pvbkQ-jk",
        alt: "John Wick Chapter 3 - Horse Stable Fight Movie Clip",
        thumb: "https://img.youtube.com/vi/Sw4pvbkQ-jk/hqdefault.jpg"
    }
],

  cast: [
    { name: "Keanu Reeves",       role: "John Wick",          img: keanureeves },
    { name: "Halle Berry",        role: "Sofia",              img: halleberry },
    { name: "Laurence Fishburne", role: "The Bowery King",    img: laurencefishburne },
    { name: "Mark Dacascos",      role: "Zero",               img: markdacascos },
    { name: "Asia Kate Dillon",   role: "The Adjudicator",    img: asiakatedillon },
    { name: "Lance Reddick",      role: "Charon",             img: lancereddick },
    { name: "Anjelica Huston",    role: "The Director",       img: anjelicahuston },
    { name: "Ian McShane",        role: "Winston",            img: ianmcshane },
    { name: "Jerome Flynn",       role: "Berrada",            img: jeromeflynn }
  ]
},

johnwick4: {
  title: "John Wick: Chapter 4",
  director: "Chad Stahelski",
  genres: ["Action", "Crime", "Thriller"],
  pills: ["2023", "2H 49M", "IMDb 7.7", "R"],
  rating: "18+",
  overview:
    "John Wick uncovers a path to defeating the High Table. But before he can earn his freedom, he must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1M_X7r3ncpm_RcVxq5_xfU0nCF-52muS7/view?usp=sharing",

  accent: "230, 40, 40",
  theme: {
    buttonColor: "#d92626",
    buttonGlow: "rgba(240, 50, 50, 0.6)",
    lineColor: "#f0a830",
    backHover: "#d92626",
    castHover: "#f0a830",
    cardHover: "#f0a830",
    playHover: "#f0a830",
    cautionColor: "#f5bc5a",
    textColor: "#eee6e2",
    castRoleColor: "#ab9a94",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 2, 2, 0.95) 0%, rgba(8, 2, 2, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 168, 48, 0.24) 0%, transparent 55%), linear-gradient(160deg, #2c0a0c 0%, #060203 100%)",
    castBackground: "linear-gradient(180deg, #060203 0%, #240a0c 100%)",
    reviewsBackground: "linear-gradient(180deg, #240a0c 0%, #3a1410 60%, #6a3a0c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591877/john_wick_4_vpcxtd.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591874/john_wick_4_poster_agd5um.jpg",

trailers: [
    {
        id: "qEVUtrk8_B4",
        alt: "John Wick Chapter 4 Official Trailer",
        thumb: "https://img.youtube.com/vi/qEVUtrk8_B4/hqdefault.jpg"
    },
    {
        id: "yjRHZEUamCc",
        alt: "John Wick Chapter 4 Final Trailer",
        thumb: "https://img.youtube.com/vi/yjRHZEUamCc/hqdefault.jpg"
    },
    {
        id: "RrmfSquUXIA",
        alt: "John Wick Chapter 4 - Stairway to Hell Movie Clip",
        thumb: "https://img.youtube.com/vi/RrmfSquUXIA/hqdefault.jpg"
    }
],

  cast: [
    { name: "Keanu Reeves",       role: "John Wick",              img: keanureeves },
    { name: "Donnie Yen",         role: "Caine",                  img: donnieyen },
    { name: "Bill Skarsgård",     role: "Marquis de Gramont",     img: billskarsgard },
    { name: "Laurence Fishburne", role: "The Bowery King",        img: laurencefishburne },
    { name: "Hiroyuki Sanada",    role: "Shimazu",                img: hiroyukisanada },
    { name: "Shamier Anderson",   role: "Tracker",                img: shamieranderson },
    { name: "Lance Reddick",      role: "Charon",                 img: lancereddick },
    { name: "Rina Sawayama",      role: "Akira",                  img: rinasawayama },
    { name: "Scott Adkins",       role: "Killa",                  img: scottadkins },
    { name: "Ian McShane",        role: "Winston",                img: ianmcshane },
    { name: "Clancy Brown",       role: "Harbinger",              img: clancybrown }
  ]
},

spidermanfarfromhome: {
  title: "Spider-Man: Far From Home",
  director: "Jon Watts",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2019", "2H 9M", "IMDb 7.4", "PG-13"],
  overview:
    "Following the events of Avengers: Endgame, Spider-Man must step up to take on new threats in a world that has changed forever. On a school trip across Europe, Peter Parker is recruited by Nick Fury to face a mysterious new hero called Mysterio.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1q4liZl6I0AxPw5Dwo7ySHJr0HLk4ollD/view?usp=sharing",

  accent: "214, 44, 36",
  theme: {
    buttonColor: "#cf2a24",
    buttonGlow: "rgba(228, 52, 44, 0.58)",
    lineColor: "#f0a838",
    backHover: "#cf2a24",
    castHover: "#f0a838",
    cardHover: "#f0a838",
    playHover: "#2b7fb0",
    cautionColor: "#f5bc5a",
    textColor: "#e6ecf2",
    castRoleColor: "#97a8b8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 8, 16, 0.94) 0%, rgba(4, 8, 16, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 168, 56, 0.26) 0%, transparent 55%), linear-gradient(160deg, #0f2a44 0%, #04080f 100%)",
    castBackground: "linear-gradient(180deg, #04080f 0%, #0b1f36 100%)",
    reviewsBackground: "linear-gradient(180deg, #0b1f36 0%, #1a2230 60%, #5a2410 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594588/spiderman_far_from_home_s87z7r.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794644910/Spider-Man__Far_from_Home_2019_fv0v5y.jpg",

trailers: [
    {
        id: "DYYtuKyMtY8",
        alt: "Spider-Man Far From Home Official Teaser Trailer",
        thumb: "https://img.youtube.com/vi/DYYtuKyMtY8/hqdefault.jpg"
    },
    {
        id: "Nt9L1jCKGnE",
        alt: "Spider-Man Far From Home Official Trailer",
        thumb: "https://img.youtube.com/vi/Nt9L1jCKGnE/hqdefault.jpg"
    },
    {
        id: "sC1vPFV-wSE",
        alt: "Spider-Man Far From Home - Molten Man Movie Clip",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf-pCpDXqu47cvtCdAxJCqogcrTu5wqczhr19vIknJBg&s=10"
    }
],

  cast: [
    { name: "Tom Holland",       role: "Peter Parker / Spider-Man",   img: tomholland },
    { name: "Samuel L. Jackson", role: "Nick Fury",                   img: samueljackson },
    { name: "Zendaya",           role: "MJ",                          img: zendaya },
    { name: "Cobie Smulders",    role: "Maria Hill",                  img: cobiesmulders },
    { name: "Jon Favreau",       role: "Happy Hogan",                 img: jonfavreau },
    { name: "Marisa Tomei",      role: "May Parker",                  img: marisatomei },
    { name: "Jake Gyllenhaal",   role: "Quentin Beck / Mysterio",     img: jakegyllenhaal },
    { name: "Jacob Batalon",     role: "Ned Leeds",                   img: jacobbatalon },
    { name: "Martin Starr",      role: "Mr. Harrington",              img: martinstarr },
    { name: "J.B. Smoove",       role: "Mr. Dell",                    img: jbsmoove }
  ]
},
rebelmoon1: {
  title: "Rebel Moon - Part One: A Child of Fire",
  director: "Zack Snyder",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2023", "2H 14M", "IMDb 5.6", "PG-13"],
  overview:
    "When a peaceful colony on the edge of the galaxy finds itself threatened by the armies of the tyrannical Regent Balisarius, they dispatch Kora, a young woman with a mysterious past, to seek out warriors from neighboring planets to help them take a stand.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1R5HWFD7M950V6ylnQNoKB0Df6F6YZYI8/view?usp=sharing",

  accent: "232, 120, 56",
  theme: {
    buttonColor: "#dc6a2c",
    buttonGlow: "rgba(240, 130, 60, 0.58)",
    lineColor: "#f0c068",
    backHover: "#dc6a2c",
    castHover: "#3aa3a8",
    cardHover: "#f0c068",
    playHover: "#3aa3a8",
    cautionColor: "#f5cc7a",
    textColor: "#efe6dc",
    castRoleColor: "#b0a088",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 8, 6, 0.94) 0%, rgba(14, 8, 6, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 120, 56, 0.28) 0%, transparent 55%), linear-gradient(160deg, #3a1a14 0%, #0a0605 100%)",
    castBackground: "linear-gradient(180deg, #0a0605 0%, #2a1610 100%)",
    reviewsBackground: "linear-gradient(180deg, #2a1610 0%, #2e2216 60%, #6a3a12 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591819/rebelmoon_tgkrwi.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594516/rebelmoon_poster_vfmehs.jpg",

trailers: [
    {
        id: "_rHLOXbFZtI",
        alt: "Rebel Moon Part One Official Teaser",
        thumb: "https://img.youtube.com/vi/_rHLOXbFZtI/hqdefault.jpg"
    },
    {
        id: "fhr3MzT6exg",
        alt: "Rebel Moon Part One Official Trailer",
        thumb: "https://img.youtube.com/vi/fhr3MzT6exg/hqdefault.jpg"
    },
    {
        id: "SFvqX1d6CZo",
        alt: "Rebel Moon Part One - Tarak Tames the Bennu Movie Clip",
        thumb: "https://img.youtube.com/vi/SFvqX1d6CZo/hqdefault.jpg"
    }
],

  cast: [
    { name: "Sofia Boutella",   role: "Kora",                 img: sofiaboutella },
    { name: "Charlie Hunnam",   role: "Kai",                  img: charliehunnam },
    { name: "Djimon Hounsou",   role: "Titus",                img: djimonhounsou },
    { name: "Ed Skrein",        role: "Atticus Noble",        img: edskrein },
    { name: "Michiel Huisman",  role: "Gunnar",               img: michielhuisman },
    { name: "Doona Bae",        role: "Nemesis",              img: doonabae },
    { name: "Staz Nair",        role: "Tarak",                img: staznair },
    { name: "Ray Fisher",       role: "Darrian Bloodaxe",     img: rayfisher },
    { name: "Anthony Hopkins",  role: "Jimmy (voice)",        img: anthonyhopkins }
  ]
},

rebelmoon2: {
  title: "Rebel Moon - Part Two: The Scargiver",
  director: "Zack Snyder",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2024", "2H 2M", "IMDb 5.1", "R"],
  overview:
    "The rebels gather on a farming moon as the Imperium closes in. With warriors from across the galaxy at her side, Kora must prepare the villagers for a final stand, while old wounds and secrets from her past come to the surface.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1R5HWFD7M950V6ylnQNoKB0Df6F6YZYI8/view?usp=sharing",

  accent: "230, 84, 52",
  theme: {
    buttonColor: "#d4482a",
    buttonGlow: "rgba(238, 96, 60, 0.6)",
    lineColor: "#ff8a3a",
    backHover: "#d4482a",
    castHover: "#ff8a3a",
    cardHover: "#ff8a3a",
    playHover: "#ff8a3a",
    cautionColor: "#ffa65a",
    textColor: "#ece2dc",
    castRoleColor: "#a8968c",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 6, 4, 0.95) 0%, rgba(14, 6, 4, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(230, 84, 52, 0.3) 0%, transparent 55%), linear-gradient(160deg, #2e1a18 0%, #080403 100%)",
    castBackground: "linear-gradient(180deg, #080403 0%, #241210 100%)",
    reviewsBackground: "linear-gradient(180deg, #241210 0%, #34201a 60%, #6a2410 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594531/rebelmoon2_vr3lk9.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594553/rebelmoon2_poster_rizagg.jpg",

trailers: [
    {
        id: "jzyn4RtV484",
        alt: "Rebel Moon Part Two Official Teaser",
        thumb: "https://img.youtube.com/vi/jzyn4RtV484/hqdefault.jpg"
    },
    {
        id: "UEJuNHOd8Dw",
        alt: "Rebel Moon Part Two Official Trailer",
        thumb: "https://img.youtube.com/vi/UEJuNHOd8Dw/hqdefault.jpg"
    },
    {
        id: "0aVMkb7st8U",
        alt: "Rebel Moon Part Two Movie Clip",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-gEe8r0YzYgL7bSHgWgj4KNAS5xy_hfjRCWlo73QQtA&s=10"
    }
],

  cast: [
    { name: "Sofia Boutella",    role: "Kora",              img: sofiaboutella },
    { name: "Charlie Hunnam",    role: "Kai",               img: charliehunnam },
    { name: "Djimon Hounsou",    role: "Titus",             img: djimonhounsou },
    { name: "Ed Skrein",         role: "Atticus Noble",     img: edskrein },
    { name: "Michiel Huisman",   role: "Gunnar",            img: michielhuisman },
    { name: "Doona Bae",         role: "Nemesis",           img: doonabae },
    { name: "Staz Nair",         role: "Tarak",             img: staznair },
    { name: "Cleopatra Coleman", role: "Sam",               img: cleopatracoleman },
    { name: "Stuart Martin",     role: "Aris",              img: stuartmartin }
  ]
},

brucealmighty: {
  title: "Bruce Almighty",
  director: "Tom Shadyac",
  genres: ["Comedy", "Drama", "Fantasy"],
  pills: ["2003", "1H 41M", "IMDb 6.8", "PG-13"],
  overview:
    "Bruce Nolan, a television reporter in Buffalo, complains about God one too many times. God gives him all of His powers for a short time so Bruce can see how hard the job is, and Bruce quickly finds out that being almighty is not as simple as it looks.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1TM_9fVpMS3HMTsHlg3emO2ZJgO-CeJLE/view?usp=sharing",

  accent: "38, 126, 222",
  theme: {
    buttonColor: "#2478d8",
    buttonGlow: "rgba(46, 140, 240, 0.55)",
    lineColor: "#e83a30",
    backHover: "#2478d8",
    castHover: "#e83a30",
    cardHover: "#e83a30",
    playHover: "#e83a30",
    cautionColor: "#ff6a5a",
    textColor: "#eaf2fb",
    castRoleColor: "#9ab4d0",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 22, 52, 0.92) 0%, rgba(6, 22, 52, 0.34) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 58, 48, 0.2) 0%, transparent 55%), linear-gradient(160deg, #0f3a78 0%, #06142c 100%)",
    castBackground: "linear-gradient(180deg, #06142c 0%, #0c2c5c 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2c5c 0%, #163a6a 60%, #5a2030 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594331/bruce_almighty_jdxamo.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591049/bruce_almighty_poster_vaqxae.jpg",

trailers: [
    {
        id: "fm5JozFXUbM",
        alt: "Bruce Almighty Official Trailer",
        thumb: "https://img.youtube.com/vi/fm5JozFXUbM/hqdefault.jpg"
    },
    {
        id: "JjEm2wjz0K0",
        alt: "Bruce Almighty Trailer 2",
        thumb: "https://img.youtube.com/vi/JjEm2wjz0K0/hqdefault.jpg"
    },
    {
        id: "RL3XbAe4bZs",
        alt: "Bruce Almighty - Bruce Meets God Movie Clip",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-wG89KBVGw7yenUdrsyL0PZWtKdZTlckfbUdaA282VQ&s=10"
    }
],

  cast: [
    { name: "Jim Carrey",       role: "Bruce Nolan",     img: jimcarrey },
    { name: "Morgan Freeman",   role: "God",             img: morganfreeman },
    { name: "Jennifer Aniston", role: "Grace Connelly",  img: jenniferaniston },
    { name: "Philip Baker Hall", role: "Jack Baylor",    img: philipbakerhall },
    { name: "Catherine Bell",   role: "Susan Ortega",    img: catherinebell },
    { name: "Lisa Ann Walter",  role: "Debbie",          img: lisaannwalter },
    { name: "Steve Carell",     role: "Evan Baxter",     img: stevecarell },
    { name: "Nora Dunn",        role: "Ally Loman",      img: noradunn },
    { name: "Eddie Jemison",    role: "Eddie",           img: eddiejemison }
  ]
},

spiderman: {
  title: "Spider-Man",
  director: "Sam Raimi",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2002", "2H 1M", "IMDb 7.4", "PG-13"],
  overview:
    "After being bitten by a genetically altered spider, nerdy high school student Peter Parker is endowed with amazing powers. Taking on the identity of Spider-Man, he must face the Green Goblin, a menace who threatens the city and everyone he loves.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1xCHzuACx_GEGsVg34djEDNvRWa8Hfab4/view?usp=sharing",

  accent: "216, 38, 34",
  theme: {
    buttonColor: "#cf2222",
    buttonGlow: "rgba(228, 48, 44, 0.58)",
    lineColor: "#f2b630",
    backHover: "#cf2222",
    castHover: "#2f6fc0",
    cardHover: "#f2b630",
    playHover: "#2f6fc0",
    cautionColor: "#f7c85a",
    textColor: "#efe8e0",
    castRoleColor: "#b0a090",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 8, 4, 0.94) 0%, rgba(14, 8, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(242, 182, 48, 0.28) 0%, transparent 55%), linear-gradient(160deg, #36200c 0%, #0a0604 100%)",
    castBackground: "linear-gradient(180deg, #0a0604 0%, #26160a 100%)",
    reviewsBackground: "linear-gradient(180deg, #26160a 0%, #3a2410 60%, #6a1a14 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591831/spiderman_t6rgct.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591737/spiderman_poster_bxejs6.jpg",

trailers: [
    {
        id: "nwyO5Ue6JUQ",
        alt: "Spider-Man Official Trailer",
        thumb: "https://img.youtube.com/vi/nwyO5Ue6JUQ/hqdefault.jpg"
    },
    {
        id: "t06RUxPbp_c",
        alt: "Spider-Man Official Trailer 2",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMX71836Wo_xehDZaRq_J1zQd26nf8xz8t4KaW5jiJkw&s=10"
    },
    {
        id: "QJaC0uGs-PE",
        alt: "Spider-Man - Green Goblin Fight Movie Clip",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzGevOHK1q6jUmUUbK7jYCb9EumQV0oQtSx4RU5Uldpg&s=10"
    }
],

  cast: [
    { name: "Tobey Maguire",     role: "Peter Parker / Spider-Man",  img: tobeymaguire },
    { name: "Willem Dafoe",      role: "Norman Osborn / Green Goblin", img: willemdafoe },
    { name: "Kirsten Dunst",     role: "Mary Jane Watson",           img: kirstendunst },
    { name: "James Franco",      role: "Harry Osborn",               img: jamesfranco },
    { name: "Cliff Robertson",   role: "Ben Parker",                 img: cliffrobertson },
    { name: "Rosemary Harris",   role: "May Parker",                 img: rosemaryharris },
    { name: "J.K. Simmons",      role: "J. Jonah Jameson",           img: jksimmons },
    { name: "Bruce Campbell",    role: "Ring Announcer",             img: brucecampbell }
  ]
},

spiderman2: {
  title: "Spider-Man 2",
  director: "Sam Raimi",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2004", "2H 7M", "IMDb 7.5", "PG-13"],
  overview:
    "Peter Parker is beset with troubles in his failing personal life as he battles a former brilliant scientist, now known as Doctor Octopus. As his powers begin to fade and the people he loves slip away, Peter wonders if he can keep being Spider-Man.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/11Cc_tQCn7HdtnMcDAR94toaWXTBB4hJi/view?usp=sharing",

  accent: "230, 140, 36",
  theme: {
    buttonColor: "#cc2424",
    buttonGlow: "rgba(236, 48, 44, 0.55)",
    lineColor: "#f5a623",
    backHover: "#cc2424",
    castHover: "#c97a2a",
    cardHover: "#f5a623",
    playHover: "#c97a2a",
    cautionColor: "#f7bc5a",
    textColor: "#f0e6da",
    castRoleColor: "#b49a80",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(16, 8, 2, 0.94) 0%, rgba(16, 8, 2, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(245, 166, 35, 0.3) 0%, transparent 55%), linear-gradient(160deg, #3c2208 0%, #0a0502 100%)",
    castBackground: "linear-gradient(180deg, #0a0502 0%, #2c1a08 100%)",
    reviewsBackground: "linear-gradient(180deg, #2c1a08 0%, #402a0e 60%, #7a4a0c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594645/spiderman2_kgauc9.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594618/spiderman2_poster_j5ncx8.jpg",

trailers: [
    {
        id: "Ymuk2yKAY5A",
        alt: "Spider-Man 2 Official Trailer",
        thumb: "https://img.youtube.com/vi/Ymuk2yKAY5A/hqdefault.jpg"
    },
    {
        id: "1s9Yln0YwCw",
        alt: "Spider-Man 2 Second Trailer",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdej6Qf3mdyEuhRp7-CzZ3sq2WJraiQT71xsc7iwjYrg&s=10"
    },
    {
        id: "2OPOGUUkauc",
        alt: "Spider-Man 2 - Train Fight Movie Clip",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8pRCxurX2ugh35DXLfUjKAiI1ftvJhaKFg_DCGPpvbA&s=10"
    }
],

  cast: [
    { name: "Tobey Maguire",    role: "Peter Parker / Spider-Man",   img: tobeymaguire },
    { name: "Kirsten Dunst",    role: "Mary Jane Watson",            img: kirstendunst },
    { name: "James Franco",     role: "Harry Osborn",                img: jamesfranco },
    { name: "Alfred Molina",    role: "Dr. Otto Octavius / Doc Ock", img: alfredmolina },
    { name: "Rosemary Harris",  role: "May Parker",                  img: rosemaryharris },
    { name: "J.K. Simmons",     role: "J. Jonah Jameson",            img: jksimmons },
    { name: "Donna Murphy",     role: "Rosalie Octavius",            img: donnamurphy },
    { name: "Daniel Gillies",   role: "John Jameson",                img: danielgillies },
    { name: "Dylan Baker",      role: "Dr. Curt Connors",            img: dylanbaker },
    { name: "Elizabeth Banks",  role: "Betty Brant",                 img: elizabethbanks }
  ]
},

spiderman3: {
  title: "Spider-Man 3",
  director: "Sam Raimi",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2007", "2H 19M", "IMDb 6.2", "PG-13"],
  overview:
    "A strange black entity from another world bonds with Peter Parker and causes inner turmoil as he contends with new villains, temptations and revenge. Torn between his two selves, Peter must decide what kind of hero he really wants to be.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1GG4Lf2_QRffEER6Te374tG8DVsFm_DxX/view?usp=sharing",

  accent: "70, 120, 180",
  theme: {
    buttonColor: "#3a6ea5",
    buttonGlow: "rgba(70, 124, 190, 0.55)",
    lineColor: "#c8d0da",
    backHover: "#3a6ea5",
    castHover: "#d02a2a",
    cardHover: "#c8d0da",
    playHover: "#d02a2a",
    cautionColor: "#e0c890",
    textColor: "#e2e8f0",
    castRoleColor: "#8c9aae",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 8, 16, 0.95) 0%, rgba(4, 8, 16, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(208, 42, 42, 0.2) 0%, transparent 55%), linear-gradient(160deg, #14233a 0%, #03060c 100%)",
    castBackground: "linear-gradient(180deg, #03060c 0%, #0f1c30 100%)",
    reviewsBackground: "linear-gradient(180deg, #0f1c30 0%, #1a2436 60%, #4a2a14 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594682/spiderman3_mqyz7q.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591735/spiderman3_poster_hpsjqk.jpg",

  trailers: [
    {
        id: "e5wUilOeOmg",
        alt: "Spider-Man 3 Official Trailer",
        thumb: "https://img.youtube.com/vi/e5wUilOeOmg/hqdefault.jpg"
    },
    {
        id: "5JgPZaF-MA8",
        alt: "Spider-Man 3 Final Trailer",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXo_ct8ah6eV7gXz6UH2Xia3yVF6vbrrFAQj7AnZ2IKw&s=10"
    },
    {
        id: "HTZsyW9um8c",
        alt: "Spider-Man 3 - Black Suit Movie Clip",
        thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyv6eYFhtHAgQPia6v9o7bjBIbqV-sQ0gmUh1gx5X-XQ&s=10"
    }
],

  cast: [
    { name: "Tobey Maguire",         role: "Peter Parker / Spider-Man",  img: tobeymaguire },
    { name: "Kirsten Dunst",         role: "Mary Jane Watson",           img: kirstendunst },
    { name: "James Franco",          role: "Harry Osborn / New Goblin",  img: jamesfranco },
    { name: "Thomas Haden Church",   role: "Flint Marko / Sandman",      img: thomashadenchurch },
    { name: "Topher Grace",          role: "Eddie Brock / Venom",        img: tophergrace },
    { name: "Bryce Dallas Howard",   role: "Gwen Stacy",                 img: brycedallashoward },
    { name: "Rosemary Harris",       role: "May Parker",                 img: rosemaryharris },
    { name: "J.K. Simmons",          role: "J. Jonah Jameson",           img: jksimmons },
    { name: "James Cromwell",        role: "Captain Stacy",              img: jamescromwell },
    { name: "Dylan Baker",           role: "Dr. Curt Connors",           img: dylanbaker }
  ]
},
twisters: {
  title: "Twisters",
  director: "Lee Isaac Chung",
  genres: ["Action", "Adventure", "Thriller"],
  pills: ["2024", "2H 2M", "IMDb 6.5", "PG-13"],
  overview:
    "Kate Cooper, a former storm chaser haunted by a devastating encounter with a tornado, is persuaded to return to the open plains of Oklahoma. There she meets Tyler Owens, a charming and reckless social-media superstar, and they find themselves in the paths of multiple converging storm systems.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1mwP7qYAYlSlsZ3rbFC-OdUnwfdzeQM4B/view?usp=sharing",

  accent: "214, 160, 74",
  theme: {
    buttonColor: "#c8903a",
    buttonGlow: "rgba(224, 168, 80, 0.55)",
    lineColor: "#f0c070",
    backHover: "#c8903a",
    castHover: "#6f8fae",
    cardHover: "#f0c070",
    playHover: "#6f8fae",
    cautionColor: "#f5cc80",
    textColor: "#ece6dc",
    castRoleColor: "#a89c88",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 12, 10, 0.94) 0%, rgba(14, 12, 10, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(214, 160, 74, 0.26) 0%, transparent 55%), linear-gradient(160deg, #2e2924 0%, #0a0908 100%)",
    castBackground: "linear-gradient(180deg, #0a0908 0%, #221e1a 100%)",
    reviewsBackground: "linear-gradient(180deg, #221e1a 0%, #2c2a28 60%, #4a3a1c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594797/twisters_cdiiss.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594761/twisters_poster_hqheno.jpg",

 trailers: [
    {
        id: "wdok0rZdmx4",
        alt: "Twisters Official Trailer",
        thumb: "https://img.youtube.com/vi/wdok0rZdmx4/hqdefault.jpg"
    },
    {
        id: "Jm27YjLnPHc",
        alt: "Twisters Official Trailer 2",
        thumb: "https://img.youtube.com/vi/Jm27YjLnPHc/hqdefault.jpg"
    },
    {
        id: "B08b-3cEKfw",
        alt: "Twisters - Kate Tells Tyler What Storm To Chase Movie Clip",
        thumb: "https://img.youtube.com/vi/B08b-3cEKfw/hqdefault.jpg"
    }
],

  cast: [
    { name: "Daisy Edgar-Jones", role: "Kate Cooper",    img: daisyedgarjones },
    { name: "Glen Powell",       role: "Tyler Owens",    img: glenpowell },
    { name: "Anthony Ramos",     role: "Javi",           img: anthonyramos },
    { name: "Brandon Perea",     role: "Boone",          img: brandonperea },
    { name: "Maura Tierney",     role: "Cathy",          img: mauratierney },
    { name: "Sasha Lane",        role: "Dani",           img: sashalane },
    { name: "Katy O'Brian",      role: "Tammy",          img: katyobrian },
    { name: "David Corenswet",   role: "Scott",          img: davidcorenswet }
  ]
},

warmachine: {
  title: "War Machine",
  director: "Patrick Hughes",
  genres: ["Action", "Sci-Fi", "War"],
  pills: ["2026", "1H 47M", "IMDb —", "R"],
  overview:
    "During a brutal Army Ranger selection course, a group of recruits and their instructors find themselves hunted by a huge, mysterious war machine from another world. To survive, a determined soldier must lead the group against an enemy that cannot be reasoned with.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/19C_drMcnbrtjWcEvkgoPKit0q1I96FV2/view?usp=sharing",

  accent: "220, 36, 44",
  theme: {
    buttonColor: "#d4202a",
    buttonGlow: "rgba(232, 40, 50, 0.6)",
    lineColor: "#ff3a3a",
    backHover: "#d4202a",
    castHover: "#7a8a56",
    cardHover: "#7a8a56",
    playHover: "#d4202a",
    cautionColor: "#ff6a5a",
    textColor: "#e4e2e2",
    castRoleColor: "#9a9696",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 3, 4, 0.95) 0%, rgba(4, 3, 4, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(220, 36, 44, 0.26) 0%, transparent 55%), linear-gradient(160deg, #1c1416 0%, #040304 100%)",
    castBackground: "linear-gradient(180deg, #040304 0%, #161012 100%)",
    reviewsBackground: "linear-gradient(180deg, #161012 0%, #22181a 60%, #4a1216 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594789/war_machine_ritjvb.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594795/war_machine_poster_fg0evv.jpg",

trailers: [
    {
        id: "AFuE1LRxm80",
        alt: "War Machine Official Trailer - Netflix",
        thumb: "https://img.youtube.com/vi/AFuE1LRxm80/hqdefault.jpg"
    },
    {
        id: "DtFSC5u4dMQ",
        alt: "War Machine Official Trailer - Alternate Upload",
        thumb: "https://img.youtube.com/vi/DtFSC5u4dMQ/hqdefault.jpg"
    },
    {
        id:  "z1aRX-FQg-w",
        alt: "War Machine - Military Squad Awakens a Mech Movie Clip",
        thumb: "https://img.youtube.com/vi/VZrrOaFxASg/hqdefault.jpg"
    }
],

  cast: [
    { name: "Alan Ritchson",   role: "Staff Sergeant 81",          img: alanritchson },
    { name: "Dennis Quaid",    role: "Sergeant Major Sheridan",    img: dennisquaid },
    { name: "Stephan James",   role: "Staff Sergeant 7",           img: stephanjames },
    { name: "Jai Courtney",    role: "Staff Sergeant 81's brother", img: jaicourtney },
    { name: "Esai Morales",    role: "First Sergeant Torres",      img: esaimorales },
    { name: "Keiynan Lonsdale", role: "60",                        img: keiynanlonsdale },
    { name: "Daniel Webber",   role: "57",                         img: danielwebber }
  ]
},

michael: {
  title: "Michael",
  director: "Antoine Fuqua",
  genres: ["Biography", "Drama", "Music"],
  pills: ["2026", "2H 7M", "IMDb —", "PG-13"],
  overview:
    "The story of Michael Jackson's life beyond the music, from the child prodigy of the Jackson 5 to his rise as a solo artist and global icon, and the family, ambition and artistry that shaped the legend.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1nqiIQhH6e-yDR71mKionxkBQE5GlTId7/view?usp=sharing",

  accent: "232, 150, 40",
  theme: {
    buttonColor: "#c8281e",
    buttonGlow: "rgba(224, 52, 40, 0.55)",
    lineColor: "#f0b040",
    backHover: "#c8281e",
    castHover: "#f0b040",
    cardHover: "#f0b040",
    playHover: "#c8281e",
    cautionColor: "#f5c460",
    textColor: "#f0e8dc",
    castRoleColor: "#b09c80",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 8, 4, 0.94) 0%, rgba(14, 8, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 176, 64, 0.28) 0%, transparent 55%), linear-gradient(160deg, #3a2410 0%, #0a0604 100%)",
    castBackground: "linear-gradient(180deg, #0a0604 0%, #2a1a0c 100%)",
    reviewsBackground: "linear-gradient(180deg, #2a1a0c 0%, #3a2410 60%, #6a2a14 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591770/michael_qkp3qt.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591718/michael_poster_ovalv3.jpg",

  trailers: [
    {
        id: "mbtgEE6rkxw",
        alt: "Michael Official Trailer",
        thumb: "https://img.youtube.com/vi/mbtgEE6rkxw/hqdefault.jpg"
    },
    {
        id: "k-YAcjaLuSI",
        alt: "Michael Official Final Trailer",
        thumb: "https://img.youtube.com/vi/k-YAcjaLuSI/hqdefault.jpg"
    },

],

  cast: [
    { name: "Jaafar Jackson",      role: "Michael Jackson",       img: jaafarjackson },
    { name: "Colman Domingo",      role: "Joe Jackson",           img: colmandomingo },
    { name: "Nia Long",            role: "Katherine Jackson",     img: nialong },
    { name: "Miles Teller",        role: "John Branca",           img: milesteller },
    { name: "Laura Harrier",       role: "Suzanne de Passe",      img: laurenharrier },
    { name: "Juliano Krue Valdi",  role: "Young Michael",         img: julianokruevaldi },
    { name: "Kat Graham",          role: "Diana Ross",            img: katgraham },
    { name: "Larenz Tate",         role: "Berry Gordy",           img: larenztate }
  ]
},

thefounder: {
  title: "The Founder",
  director: "John Lee Hancock",
  genres: ["Biography", "Drama", "History"],
  pills: ["2016", "1H 55M", "IMDb 7.2", "PG-13"],
  overview:
    "The story of Ray Kroc, a salesman who turned a small California burger stand run by two brothers into the biggest restaurant business in the world, with a combination of ambition, persistence and ruthlessness.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1UZFGPHA_aDhzj8bRBNoL6dyXOAAHm-_J/view?usp=sharing",

  accent: "220, 28, 16",
  theme: {
    buttonColor: "#d81c10",
    buttonGlow: "rgba(232, 40, 24, 0.58)",
    lineColor: "#f5b820",
    backHover: "#d81c10",
    castHover: "#f5b820",
    cardHover: "#f5b820",
    playHover: "#f5b820",
    cautionColor: "#f7ca4a",
    textColor: "#efe8dc",
    castRoleColor: "#a89c84",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 4, 4, 0.94) 0%, rgba(10, 4, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(245, 184, 32, 0.26) 0%, transparent 55%), linear-gradient(160deg, #141428 0%, #05050c 100%)",
    castBackground: "linear-gradient(180deg, #05050c 0%, #10101e 100%)",
    reviewsBackground: "linear-gradient(180deg, #10101e 0%, #2a1010 60%, #6a1410 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591745/the_founder_tjjfoa.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591739/the_founder_poster_mmtb9k.jpg",

trailers: [
    {
        id: "ksLZEepQ0nA",
        alt: "The Founder Official Trailer",
        thumb: "https://img.youtube.com/vi/ksLZEepQ0nA/hqdefault.jpg"
    },
    {
        id: "VIK9tsiMSd8",
        alt: "The Founder Second Trailer",
        thumb: "https://img.youtube.com/vi/VIK9tsiMSd8/hqdefault.jpg"
    },
    {
        id: "n5uadToINEY",
        alt: "The Founder - Milkshake Movie Clip",
        thumb: "https://img.youtube.com/vi/n5uadToINEY/hqdefault.jpg"
    }
],

  cast: [
    { name: "Michael Keaton",      role: "Ray Kroc",           img: michaelkeaton },
    { name: "Nick Offerman",       role: "Dick McDonald",      img: nickofferman },
    { name: "John Carroll Lynch",  role: "Mac McDonald",       img: johncarrolllynch },
    { name: "Laura Dern",          role: "Ethel Kroc",         img: lauradern },
    { name: "Linda Cardellini",    role: "Joan Smith",         img: lindacardellini },
    { name: "B.J. Novak",          role: "Harry Sonneborn",    img: bjnovak },
    { name: "Patrick Wilson",      role: "Rollie Smith",       img: patrickwilson }
  ]
},

barbie: {
  title: "Barbie",
  director: "Greta Gerwig",
  genres: ["Adventure", "Comedy", "Fantasy"],
  pills: ["2023", "1H 54M", "IMDb 6.8", "PG-13"],
  overview:
    "Barbie suffers a crisis that leads her to question her world and her existence. Leaving the perfect world of Barbie Land, she heads to the real world with Ken to find out what it means to be human.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1B8zq24PGxq4RcJ-Quv3ktpq1noqYBvY0/view?usp=sharing",

  accent: "236, 52, 150",
  theme: {
    buttonColor: "#e0208a",
    buttonGlow: "rgba(244, 60, 160, 0.58)",
    lineColor: "#4cb8f0",
    backHover: "#e0208a",
    castHover: "#4cb8f0",
    cardHover: "#4cb8f0",
    playHover: "#4cb8f0",
    cautionColor: "#ff8ac8",
    textColor: "#fbeaf4",
    castRoleColor: "#d49abc",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(40, 6, 28, 0.92) 0%, rgba(40, 6, 28, 0.34) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(76, 184, 240, 0.22) 0%, transparent 55%), linear-gradient(160deg, #6a1248 0%, #1c0614 100%)",
    castBackground: "linear-gradient(180deg, #1c0614 0%, #4a0e34 100%)",
    reviewsBackground: "linear-gradient(180deg, #4a0e34 0%, #5a1a4a 60%, #1a4a74 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578176/barbie_voqo44.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578178/barbie_poster_go9pcp.jpg",

trailers: [
    {
        id: "8zIf0XvoL9Y",
        alt: "Barbie Official Teaser Trailer",
        thumb: "https://img.youtube.com/vi/8zIf0XvoL9Y/hqdefault.jpg"
    },
    {
        id: "pBk4NYhWNMM",
        alt: "Barbie Official Main Trailer",
        thumb: "https://img.youtube.com/vi/pBk4NYhWNMM/hqdefault.jpg"
    },
    {
        id: "gvZccmVDl9Y",
        alt: "Barbie - Just Allan Movie Clip",
        thumb: "https://img.youtube.com/vi/gvZccmVDl9Y/hqdefault.jpg"
    }
],

  cast: [
    { name: "Margot Robbie",     role: "Barbie",             img: margotrobbie },
    { name: "Ryan Gosling",      role: "Ken",                img: ryangosling },
    { name: "America Ferrera",   role: "Gloria",             img: americaferrera },
    { name: "Kate McKinnon",     role: "Weird Barbie",       img: katemckinnon },
    { name: "Issa Rae",          role: "President Barbie",   img: issarae },
    { name: "Rhea Perlman",      role: "Ruth Handler",       img: rheaperlman },
    { name: "Will Ferrell",      role: "Mattel CEO",         img: willferrell },
    { name: "Simu Liu",          role: "Ken",                img: simuliu },
    { name: "Kingsley Ben-Adir", role: "Ken",                img: kingsleybenadir },
    { name: "Alexandra Shipp",   role: "Writer Barbie",      img: alexandrashipp },
    { name: "Michael Cera",      role: "Allan",              img: michaelcera }
  ]
},
dungeonsanddragons: {
  title: "Dungeons & Dragons: Honor Among Thieves",
  director: "John Francis Daley, Jonathan Goldstein",
  genres: ["Action", "Adventure", "Comedy", "Fantasy"],
  pills: ["2023", "2H 14M", "IMDb 7.2", "PG-13"],
  overview:
    "A charming thief and a band of unlikely adventurers undertake an epic heist to retrieve a lost relic, but things go dangerously awry when they run afoul of the wrong people.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/16pJMF1XXjvOA79zdoqJlNSUy9lWPlEHm/view?usp=sharing",

  accent: "226, 58, 28",
  theme: {
    buttonColor: "#d42a14",
    buttonGlow: "rgba(236, 62, 30, 0.58)",
    lineColor: "#f59a3a",
    backHover: "#d42a14",
    castHover: "#f59a3a",
    cardHover: "#f59a3a",
    playHover: "#f59a3a",
    cautionColor: "#ffb866",
    textColor: "#f6e8de",
    castRoleColor: "#b99884",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(18, 4, 4, 0.94) 0%, rgba(18, 4, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(245, 154, 58, 0.28) 0%, transparent 55%), linear-gradient(160deg, #4a0e0a 0%, #0c0303 100%)",
    castBackground: "linear-gradient(180deg, #0c0303 0%, #2e0a08 100%)",
    reviewsBackground: "linear-gradient(180deg, #2e0a08 0%, #4a1208 60%, #7a2a0c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594363/dungeons_and_dragons_cijq9q.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591326/dungeons_and_dragons_poster_d9njc9.jpg",

 
trailers: [
  {
    id: "IiMinixSXII",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/IiMinixSXII/hqdefault.jpg"
  },
  {
    id: "HGvv-Hhft3U",
    alt: "New Official Trailer",
    thumb: "https://img.youtube.com/vi/HGvv-Hhft3U/hqdefault.jpg"
  },
  {
    id: "syU2tunI8eA",
    alt: "Let the Games Begin - Movie Clip",
    thumb: "https://img.youtube.com/vi/syU2tunI8eA/hqdefault.jpg"
  }
],

  cast: [
    { name: "Chris Pine",         role: "Edgin Darvis",   img: chrispine },
    { name: "Michelle Rodriguez", role: "Holga Kilgore",  img: michellerodriguez },
    { name: "Regé-Jean Page",     role: "Xenk Yendar",    img: regejeanpage },
    { name: "Justice Smith",      role: "Simon Aumar",    img: justicesmith },
    { name: "Sophia Lillis",      role: "Doric",          img: sophialillis },
    { name: "Hugh Grant",         role: "Forge Fitzwilliam", img: hughgrant },
    { name: "Daisy Head",         role: "Sofina",         img: daisyhead }
  ]
},

sonic: {
  title: "Sonic the Hedgehog",
  director: "Jeff Fowler",
  genres: ["Action", "Adventure", "Comedy", "Family"],
  pills: ["2020", "1H 39M", "IMDb 6.5", "PG"],
  overview:
    "After discovering a small, blue, fast hedgehog, a small-town police officer must help him defeat the evil genius Dr. Robotnik, who wants to dissect him in order to harness his powers.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1fOOjuXSCtezKp37uIlJ2p3nLlzfWwTPg/view?usp=sharing",

  accent: "34, 112, 240",
  theme: {
    buttonColor: "#1c6ff0",
    buttonGlow: "rgba(40, 120, 255, 0.58)",
    lineColor: "#f5b820",
    backHover: "#1c6ff0",
    castHover: "#f5b820",
    cardHover: "#f5b820",
    playHover: "#e53030",
    cautionColor: "#f7ca4a",
    textColor: "#e8f0fc",
    castRoleColor: "#8aa4c8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 10, 28, 0.93) 0%, rgba(4, 10, 28, 0.36) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(245, 184, 32, 0.22) 0%, transparent 55%), linear-gradient(160deg, #0e2a66 0%, #040a1c 100%)",
    castBackground: "linear-gradient(180deg, #040a1c 0%, #0a1c48 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a1c48 0%, #12307a 60%, #5a1a24 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594575/sonic_i1jp9b.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594580/sonic_poster_coqil8.jpg",


trailers: [
  {
    id: "szby7ZHLnkA",
    alt: "New Official Trailer",
    thumb: "https://img.youtube.com/vi/szby7ZHLnkA/hqdefault.jpg"
  },
  {
    id: "DHR3aHwMe2g",
    alt: "Official Trailer - Paramount Movies",
    thumb: "https://img.youtube.com/vi/DHR3aHwMe2g/hqdefault.jpg"
  },

],

  cast: [
    { name: "Ben Schwartz",     role: "Sonic (voice)",       img: benschwartz },
    { name: "James Marsden",    role: "Tom Wachowski",       img: jamesmarsden },
    { name: "Jim Carrey",       role: "Dr. Robotnik",        img: jimcarrey },
    { name: "Tika Sumpter",     role: "Maddie Wachowski",    img: tikasumpter },
    { name: "Adam Pally",       role: "Wade Whipple",        img: adampally },
    { name: "Natasha Rothwell", role: "Rachel",              img: natasharothwell }
  ]
},

sonic2: {
  title: "Sonic the Hedgehog 2",
  director: "Jeff Fowler",
  genres: ["Action", "Adventure", "Comedy", "Family"],
  pills: ["2022", "2H 2M", "IMDb 6.5", "PG"],
  overview:
    "When the manic Dr. Robotnik returns to Earth with a new ally, Knuckles the Echidna, Sonic and his new friend Tails are all that stand in their way on a global journey to find a powerful emerald.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/12CpoZZj337nV3zcxNXtiHSGvqcZkqi4a/view?usp=sharing",

  accent: "40, 110, 235",
  theme: {
    buttonColor: "#2272ee",
    buttonGlow: "rgba(44, 120, 255, 0.58)",
    lineColor: "#f5a830",
    backHover: "#2272ee",
    castHover: "#f5a830",
    cardHover: "#e03a2c",
    playHover: "#e03a2c",
    cautionColor: "#ffc46a",
    textColor: "#eaf0fa",
    castRoleColor: "#92a6c6",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 8, 24, 0.94) 0%, rgba(6, 8, 24, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(245, 168, 48, 0.24) 0%, transparent 55%), linear-gradient(160deg, #10246a 0%, #05061a 100%)",
    castBackground: "linear-gradient(180deg, #05061a 0%, #0c1a52 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c1a52 0%, #3a1440 60%, #8a2418 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594570/sonic_2_llazm6.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591732/sonic_2_poster_bhkd2v.jpg",

 
trailers: [
  {
    id: "G5kzUpWAusI",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/G5kzUpWAusI/hqdefault.jpg"
  },
  {
    id: "47r8FXYZWNU",
    alt: "Final Trailer",
    thumb: "https://img.youtube.com/vi/47r8FXYZWNU/hqdefault.jpg"
  },
  {
    id: "qdJfgKGgHP4",
    alt: "I Make This Look Good - Movie Clip",
    thumb: "https://img.youtube.com/vi/qdJfgKGgHP4/hqdefault.jpg"
  }
],

  cast: [
    { name: "Ben Schwartz",          role: "Sonic (voice)",     img: benschwartz },
    { name: "Idris Elba",            role: "Knuckles (voice)",  img: idriselba },
    { name: "Colleen O'Shaughnessey",role: "Tails (voice)",     img: colleenoshaughnessey },
    { name: "James Marsden",         role: "Tom Wachowski",     img: jamesmarsden },
    { name: "Jim Carrey",            role: "Dr. Robotnik",      img: jimcarrey },
    { name: "Tika Sumpter",          role: "Maddie Wachowski",  img: tikasumpter },
    { name: "Shemar Moore",          role: "Randall",           img: shemarmoore }
  ]
},
arrival: {
  title: "Arrival",
  director: "Denis Villeneuve",
  genres: ["Drama", "Mystery", "Sci-Fi"],
  pills: ["2016", "1H 56M", "IMDb 7.9", "PG-13"],
  overview:
    "A linguist is recruited by the military to communicate with alien lifeforms after twelve mysterious spacecraft land around the world, and must decipher their language before tensions lead to war.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/13-D3ZUw2m96tb2nnP1gweGyNMfzn93lz/view?usp=sharing",

  accent: "120, 150, 170",
  theme: {
    buttonColor: "#4a7a96",
    buttonGlow: "rgba(110, 160, 190, 0.5)",
    lineColor: "#a6bccb",
    backHover: "#4a7a96",
    castHover: "#a6bccb",
    cardHover: "#a6bccb",
    playHover: "#7aa8c4",
    cautionColor: "#bcd0dc",
    textColor: "#e6edf2",
    castRoleColor: "#8a9eac",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 14, 20, 0.94) 0%, rgba(8, 14, 20, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(166, 188, 203, 0.2) 0%, transparent 55%), linear-gradient(160deg, #26343e 0%, #080c10 100%)",
    castBackground: "linear-gradient(180deg, #080c10 0%, #18242c 100%)",
    reviewsBackground: "linear-gradient(180deg, #18242c 0%, #2a3c48 60%, #46606e 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578146/arrival_dcqnge.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578148/arrival_poster_soddug.jpg",


trailers: [
  {
    id: "tFMo3UJ4B4g",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/tFMo3UJ4B4g/hqdefault.jpg"
  },
  {
    id: "7W1m5ER3I1Y",
    alt: "Final Trailer",
    thumb: "https://img.youtube.com/vi/7W1m5ER3I1Y/hqdefault.jpg"
  },
  {
    id: "zl7eQbGASF0",
    alt: "They Need to See Me - Movie Clip",
    thumb: "https://img.youtube.com/vi/zl7eQbGASF0/hqdefault.jpg"
  }
],

  cast: [
    { name: "Amy Adams",          role: "Louise Banks",      img: amyadams },
    { name: "Jeremy Renner",      role: "Ian Donnelly",      img: jeremyrenner },
    { name: "Forest Whitaker",    role: "Colonel Weber",     img: forestwhitaker },
    { name: "Michael Stuhlbarg",  role: "Agent Halpern",     img: michaelstuhlbarg }
  ]
},

smile: {
  title: "Smile",
  director: "Parker Finn",
  genres: ["Horror", "Mystery", "Thriller"],
  pills: ["2022", "1H 55M", "IMDb 6.5", "R"],
  overview:
    "After witnessing a bizarre, traumatic incident involving a patient, a psychiatrist becomes increasingly convinced that an unknown entity is following her, and must confront her past to survive.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1o_7y-RjWWHmf8eq4H0EVW3dKLPPMqR2L/view?usp=sharing",

  accent: "200, 32, 26",
  theme: {
    buttonColor: "#c4201a",
    buttonGlow: "rgba(220, 40, 30, 0.55)",
    lineColor: "#d8782a",
    backHover: "#c4201a",
    castHover: "#d8782a",
    cardHover: "#c4201a",
    playHover: "#e03a2c",
    cautionColor: "#e8924a",
    textColor: "#ece4de",
    castRoleColor: "#a08c80",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 4, 4, 0.95) 0%, rgba(6, 4, 4, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(216, 120, 42, 0.2) 0%, transparent 55%), linear-gradient(160deg, #2a1210 0%, #050303 100%)",
    castBackground: "linear-gradient(180deg, #050303 0%, #1a0c0a 100%)",
    reviewsBackground: "linear-gradient(180deg, #1a0c0a 0%, #2e100c 60%, #5a1610 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594567/smile_rnlyv8.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591733/smile_poster_pievrh.jpg",

  
trailers: [
  {
    id: "BcDK7lkzzsU",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/BcDK7lkzzsU/hqdefault.jpg"
  },
  {
    id: "-8d987Wtkxs",
    alt: "Final Trailer",
    thumb: "https://img.youtube.com/vi/-8d987Wtkxs/hqdefault.jpg"
  }
],

  cast: [
    { name: "Sosie Bacon",     role: "Dr. Rose Cotter",         img: sosiebacon },
    { name: "Jessie T. Usher", role: "Trevor",                  img: jessietusher },
    { name: "Kyle Gallner",    role: "Joel",                    img: kylegallner },
    { name: "Caitlin Stasey",  role: "Laura Weaver",            img: caitlinstasey },
    { name: "Kal Penn",        role: "Dr. Morgan Desai",        img: kalpenn },
    { name: "Robin Weigert",   role: "Dr. Madeline Northcott",  img: robinweigert }
  ]
},

ghosted: {
  title: "Ghosted",
  director: "Dexter Fletcher",
  genres: ["Action", "Adventure", "Comedy", "Romance"],
  pills: ["2023", "2H 1M", "IMDb 5.9", "PG-13"],
  overview:
    "Salt-of-the-earth Cole falls head over heels for enigmatic Sadie, but then makes the shocking discovery that she's a secret agent. Before they can decide on a second date, Cole and Sadie are swept away on an international adventure to save the world.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1oPGeEMpY02FQ_41vLHC3ahEdfXhRKztp/view?usp=sharing",

  accent: "232, 100, 32",
  theme: {
    buttonColor: "#e0601c",
    buttonGlow: "rgba(240, 110, 36, 0.58)",
    lineColor: "#f0a060",
    backHover: "#e0601c",
    castHover: "#f0a060",
    cardHover: "#f0a060",
    playHover: "#c46a7e",
    cautionColor: "#f6b47a",
    textColor: "#f6ebe2",
    castRoleColor: "#bb9a84",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(18, 8, 4, 0.94) 0%, rgba(18, 8, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 160, 96, 0.24) 0%, transparent 55%), linear-gradient(160deg, #4a2010 0%, #0c0604 100%)",
    castBackground: "linear-gradient(180deg, #0c0604 0%, #2c1409 100%)",
    reviewsBackground: "linear-gradient(180deg, #2c1409 0%, #4a2010 60%, #6a3040 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594446/ghosted_thmolu.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594398/ghosted_poster_qyluws.jpg",

trailers: [
  {
    id: "jCGTRg-T5vE",
    alt: "Official Full Trailer - Skydance",
    thumb: "https://img.youtube.com/vi/jCGTRg-T5vE/hqdefault.jpg"
  },
  {
    id: "SZaF28DrhFg",
    alt: "Official Trailer - Apple TV",
    thumb: "https://img.youtube.com/vi/SZaF28DrhFg/hqdefault.jpg"
  }
],


  cast: [
    { name: "Chris Evans",   role: "Cole Turner",   img: chrisevans },
    { name: "Ana de Armas",  role: "Sadie Rhodes",  img: anadearmas },
    { name: "Adrien Brody",  role: "Leveque",       img: adrienbrody }
  ]
},

sonic3: {
  title: "Sonic the Hedgehog 3",
  director: "Jeff Fowler",
  genres: ["Action", "Adventure", "Comedy", "Family"],
  pills: ["2024", "1H 50M", "IMDb 7.0", "PG"],
  overview:
    "Sonic, Knuckles and Tails reunite against a powerful new adversary, Shadow, a mysterious villain with powers unlike anything they have faced before. With their abilities outmatched, Team Sonic must seek out an unlikely alliance.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1Z3D-_wSaJLrTu8IEu8pWM_0l2fw-ytt9/view?usp=sharing",

  accent: "52, 110, 238",
  theme: {
    buttonColor: "#2a6cf0",
    buttonGlow: "rgba(50, 120, 255, 0.58)",
    lineColor: "#f5b020",
    backHover: "#2a6cf0",
    castHover: "#f5b020",
    cardHover: "#f05a2a",
    playHover: "#f05a2a",
    cautionColor: "#ffc45a",
    textColor: "#eaeefa",
    castRoleColor: "#9aa6c8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 6, 26, 0.94) 0%, rgba(6, 6, 26, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 90, 42, 0.26) 0%, transparent 55%), linear-gradient(160deg, #141e70 0%, #05051a 100%)",
    castBackground: "linear-gradient(180deg, #05051a 0%, #0e1654 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e1654 0%, #3a1a5a 60%, #8a2a1c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591849/sonic_3_jyq0dh.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594579/sonic_3_poster_r8xkek.jpg",

  
trailers: [
  {
    id: "OSOyFiOiNd4",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/OSOyFiOiNd4/hqdefault.jpg"
  },
  {
    id: "8Ev6_T1ipY0",
    alt: "Official Trailer - Paramount Pictures India",
    thumb: "https://img.youtube.com/vi/8Ev6_T1ipY0/hqdefault.jpg"
  },
  {
    id: "kI7RdKPpPFc",
    alt: "Exclusive Movie Clip",
    thumb: "https://img.youtube.com/vi/kI7RdKPpPFc/hqdefault.jpg"
  }
],

  cast: [
    { name: "Ben Schwartz",           role: "Sonic (voice)",       img: benschwartz },
    { name: "Keanu Reeves",           role: "Shadow (voice)",      img: keanureeves },
    { name: "Idris Elba",             role: "Knuckles (voice)",    img: idriselba },
    { name: "Colleen O'Shaughnessey", role: "Tails (voice)",       img: colleenoshaughnessey },
    { name: "Jim Carrey",             role: "Dr. Robotnik",        img: jimcarrey },
    { name: "James Marsden",          role: "Tom Wachowski",       img: jamesmarsden },
    { name: "Tika Sumpter",           role: "Maddie Wachowski",    img: tikasumpter },
    { name: "Lee Majdoub",            role: "Agent Stone",         img: leemajdoub }
  ]
},

onceuponatimeinhollywood: {
  title: "Once Upon a Time in Hollywood",
  director: "Quentin Tarantino",
  genres: ["Comedy", "Crime", "Drama"],
  pills: ["2019", "2H 41M", "IMDb 7.6", "R"],
  overview:
    "A faded television actor and his stunt double strive to achieve fame and success in the final years of Hollywood's Golden Age in 1969 Los Angeles.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1xzH4ywzt052I3hRYmphlZ8l9cFhN8EyN/view?usp=sharing",

  accent: "232, 176, 32",
  theme: {
    buttonColor: "#d89a14",
    buttonGlow: "rgba(240, 180, 40, 0.55)",
    lineColor: "#f0c040",
    backHover: "#d89a14",
    castHover: "#f0c040",
    cardHover: "#c8503c",
    playHover: "#c8503c",
    cautionColor: "#f5cf68",
    textColor: "#f4ead8",
    castRoleColor: "#b4a07c",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 10, 4, 0.94) 0%, rgba(14, 10, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 192, 64, 0.26) 0%, transparent 55%), linear-gradient(160deg, #3a2a10 0%, #0a0804 100%)",
    castBackground: "linear-gradient(180deg, #0a0804 0%, #281c0a 100%)",
    reviewsBackground: "linear-gradient(180deg, #281c0a 0%, #3a2a10 60%, #5a2c1c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794645772/wp4450543-once-upon-a-time-in-hollywood-wallpapers_lulwph.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591725/onceuponatimeinhollywood_poster_vqaary.jpg",


trailers: [
  {
    id: "Scf8nIJCvs4",
    alt: "Official Teaser Trailer",
    thumb: "https://img.youtube.com/vi/Scf8nIJCvs4/hqdefault.jpg"
  },
  {
    id: "ELeMaP8EPAA",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/ELeMaP8EPAA/hqdefault.jpg"
  },
  {
    id: "q6lCcjv-214",
    alt: "Cliff, Randy, and Rick - Movie Clip",
    thumb: "https://img.youtube.com/vi/q6lCcjv-214/hqdefault.jpg"
  }
],
  cast: [
    { name: "Leonardo DiCaprio",  role: "Rick Dalton",        img: leonardodicaprio },
    { name: "Brad Pitt",          role: "Cliff Booth",        img: bradpitt },
    { name: "Margot Robbie",      role: "Sharon Tate",        img: margotrobbie },
    { name: "Emile Hirsch",       role: "Jay Sebring",        img: emilehirsch },
    { name: "Margaret Qualley",   role: "Pussycat",           img: margaretqualley },
    { name: "Timothy Olyphant",   role: "James Stacy",        img: timothyolyphant },
    { name: "Julia Butters",      role: "Trudi",              img: juliabutters },
    { name: "Austin Butler",      role: "Tex",                img: austinbutler },
    { name: "Dakota Fanning",     role: "Squeaky",            img: dakotafanning },
    { name: "Bruce Dern",         role: "George Spahn",       img: brucedern },
    { name: "Al Pacino",          role: "Marvin Schwarz",     img: alpacino }
  ]
},

theintern: {
  title: "The Intern",
  director: "Nancy Meyers",
  genres: ["Comedy", "Drama"],
  pills: ["2015", "2H 1M", "IMDb 7.1", "PG-13"],
  overview:
    "70-year-old widower Ben Whittaker has discovered that retirement isn't all it's cracked up to be. He becomes a senior intern at an online fashion site, founded by Jules Ostin, and the two form an unlikely and heartwarming bond.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1WQYm48Wcppf2E09HrohIZbTe7uOFx5bV/view?usp=sharing",

  accent: "200, 32, 42",
  theme: {
    buttonColor: "#c8202a",
    buttonGlow: "rgba(220, 40, 50, 0.5)",
    lineColor: "#8aa2c8",
    backHover: "#c8202a",
    castHover: "#8aa2c8",
    cardHover: "#8aa2c8",
    playHover: "#e03a46",
    cautionColor: "#a8bcd8",
    textColor: "#eeeef2",
    castRoleColor: "#9a9eae",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 10, 16, 0.93) 0%, rgba(10, 10, 16, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(200, 32, 42, 0.2) 0%, transparent 55%), linear-gradient(160deg, #1c2438 0%, #08090e 100%)",
    castBackground: "linear-gradient(180deg, #08090e 0%, #141a2a 100%)",
    reviewsBackground: "linear-gradient(180deg, #141a2a 0%, #1e2842 60%, #4a1a24 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594700/the_intern_g3angx.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594688/the_intern_poster_tpmfh3.jpg",

trailers: [
  {
    id: "ZU3Xban0Y6A",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/ZU3Xban0Y6A/hqdefault.jpg"
  },
  {
    id: "f6dKhzYgksc",
    alt: "Official Trailer 2",
    thumb: "https://img.youtube.com/vi/f6dKhzYgksc/hqdefault.jpg"
  },
  {
    id: "324pojjHOhI",
    alt: "Full Movie Preview",
    thumb: "https://img.youtube.com/vi/324pojjHOhI/hqdefault.jpg"
  }
],

  cast: [
    { name: "Robert De Niro",  role: "Ben Whittaker",  img: robertdeniro },
    { name: "Anne Hathaway",   role: "Jules Ostin",    img: annehathaway },
    { name: "Rene Russo",      role: "Fiona",          img: reneruso },
    { name: "Anders Holm",     role: "Matt",           img: andersholm },
    { name: "Adam DeVine",     role: "Jason",          img: adamdevine },
    { name: "Andrew Rannells", role: "Cameron",        img: andrewrannells }
  ]
},

perksofbeingawallflower: {
  title: "The Perks of Being a Wallflower",
  director: "Stephen Chbosky",
  genres: ["Drama", "Romance"],
  pills: ["2012", "1H 42M", "IMDb 7.8", "PG-13"],
  overview:
    "An introvert freshman is taken under the wings of two seniors who welcome him to the real world, helping him navigate friendship, first love and the pain of his past.",
  language: "English",
  watchLink: "https://drive.google.com/file/d/1o7B5IZG0XVtmfTosexwpbQ77YfAc_xbs/view?usp=sharing",

  accent: "160, 204, 32",
  theme: {
    buttonColor: "#9ccc1c",
    buttonGlow: "rgba(168, 220, 40, 0.5)",
    lineColor: "#d8963c",
    backHover: "#9ccc1c",
    castHover: "#d8963c",
    cardHover: "#9ccc1c",
    playHover: "#d8963c",
    cautionColor: "#c4e45a",
    textColor: "#f0f2e4",
    castRoleColor: "#a2a880",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 14, 4, 0.94) 0%, rgba(10, 14, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(156, 204, 28, 0.22) 0%, transparent 55%), linear-gradient(160deg, #2c3a10 0%, #080a04 100%)",
    castBackground: "linear-gradient(180deg, #080a04 0%, #1a2408 100%)",
    reviewsBackground: "linear-gradient(180deg, #1a2408 0%, #2c3a10 60%, #5a3a14 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594737/theperksofbeingawallflower_devxhw.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594738/theperksofbeingawallflower_poster_bm3tlm.jpg",



trailers: [
  {
    id: "gLFSzm8Bq38",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/gLFSzm8Bq38/hqdefault.jpg"
  },
  {
    id: "10R4HJFj0JE",
  alt: "Official Trailer",
  thumb: "https://img.youtube.com/vi/10R4HJFj0JE/hqdefault.jpg"
  },
  {
    id: "MmPU9OjE2X8",
    alt: "You're a Wallflower - Movie Clip",
    thumb: "https://img.youtube.com/vi/MmPU9OjE2X8/hqdefault.jpg"
  }
],

  cast: [
    { name: "Logan Lerman",     role: "Charlie",             img: loganlerman },
    { name: "Emma Watson",      role: "Sam",                 img: emmawatson },
    { name: "Ezra Miller",      role: "Patrick",             img: ezramiller },
    { name: "Mae Whitman",      role: "Mary Elizabeth",      img: maewhitman },
    { name: "Kate Walsh",       role: "Charlie's Mom",       img: katewalsh },
    { name: "Dylan McDermott",  role: "Charlie's Dad",       img: dylanmcdermott },
    { name: "Paul Rudd",        role: "Mr. Anderson",        img: paulrudd },
    { name: "Nina Dobrev",      role: "Candace",             img: ninadobrev }
  ]
},
intothewild: {
  title: "Into the Wild",
  director: "Sean Penn",
  genres: ["Adventure", "Biography", "Drama"],
  pills: ["2007", "2H 28M", "IMDb 8.1", "R"],
  overview:
    "After graduating from Emory University, top student and athlete Christopher McCandless abandons his possessions, gives his entire savings to charity and hitchhikes to Alaska to live in the wilderness.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "",

  accent: "20, 130, 150",
  theme: {
    buttonColor: "#0e7a8c",
    buttonGlow: "rgba(30, 150, 170, 0.5)",
    lineColor: "#d8a850",
    backHover: "#0e7a8c",
    castHover: "#d8a850",
    cardHover: "#d8a850",
    playHover: "#2a9a6a",
    cautionColor: "#ecc47a",
    textColor: "#eaf0ee",
    castRoleColor: "#8aa49c",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 14, 12, 0.94) 0%, rgba(4, 14, 12, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(216, 168, 80, 0.2) 0%, transparent 55%), linear-gradient(160deg, #123a38 0%, #040a09 100%)",
    castBackground: "linear-gradient(180deg, #040a09 0%, #0c2422 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2422 0%, #14403a 60%, #4a3a1a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594434/into_the_wild_a0ny1d.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594432/into_the_wild_poster_heoyn9.jpg",


trailers: [
  {
    id: "XZG1FzyB8DI",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/XZG1FzyB8DI/hqdefault.jpg"
  },
  {
    id: "g7ArZ7VD-QQ",
    alt: "Into the Wild - Trailer",
    thumb: "https://img.youtube.com/vi/g7ArZ7VD-QQ/hqdefault.jpg"
  },
  {
    id: "DziEyqOWc9c",
    alt: "Chris Meets Tracy - Movie Clip",
    thumb: "https://img.youtube.com/vi/DziEyqOWc9c/hqdefault.jpg"
  }
],
  cast: [
    { name: "Emile Hirsch",       role: "Christopher McCandless",  img: emilehirsch },
    { name: "Marcia Gay Harden",  role: "Billie McCandless",       img: marciagayharden },
    { name: "William Hurt",       role: "Walt McCandless",         img: williamhurt },
    { name: "Jena Malone",        role: "Carine McCandless",       img: jenamalone },
    { name: "Catherine Keener",   role: "Jan Burres",              img: catherinekeener },
    { name: "Vince Vaughn",       role: "Wayne Westerberg",        img: vincevaughn },
    { name: "Hal Holbrook",       role: "Ron Franz",               img: halholbrook }
  ]
},

worldwarz: {
  title: "World War Z",
  director: "Marc Forster",
  genres: ["Action", "Adventure", "Horror", "Sci-Fi"],
  pills: ["2013", "1H 56M", "IMDb 7.0", "PG-13"],
  overview:
    "Former United Nations employee Gerry Lane traverses the world in a race against time to stop a zombie pandemic that is toppling armies and governments, and threatening to destroy humanity itself.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/12BMK68lxoYZLNO3fHKYbY9zrENgCY7AK/view?usp=sharing",

  accent: "200, 40, 30",
  theme: {
    buttonColor: "#c8281e",
    buttonGlow: "rgba(220, 44, 32, 0.55)",
    lineColor: "#e8a860",
    backHover: "#c8281e",
    castHover: "#e8a860",
    cardHover: "#e8a860",
    playHover: "#e8a860",
    cautionColor: "#f0c088",
    textColor: "#ececec",
    castRoleColor: "#9a9ea4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 8, 10, 0.94) 0%, rgba(8, 8, 10, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 168, 96, 0.2) 0%, transparent 55%), linear-gradient(160deg, #2a2c32 0%, #08090b 100%)",
    castBackground: "linear-gradient(180deg, #08090b 0%, #1a1c22 100%)",
    reviewsBackground: "linear-gradient(180deg, #1a1c22 0%, #2a2428 60%, #5a1812 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594260/world_war_z_r2nfaw.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594796/world_war_z_poster_bzzotw.jpg",


trailers: [
  {
    id: "wkVrRhkFV-A",
    alt: "Official Teaser Trailer",
    thumb: "https://img.youtube.com/vi/wkVrRhkFV-A/hqdefault.jpg"
  },
  {
    id: "689ow8Q8axE",
    alt: "International Official Teaser",
    thumb: "https://img.youtube.com/vi/689ow8Q8axE/hqdefault.jpg"
  },
  {
    id: "8QM_lwa76hM",
    alt: "Attacking the Chopper - Movie Clip",
    thumb: "https://img.youtube.com/vi/8QM_lwa76hM/hqdefault.jpg"
  }
],
  cast: [
    { name: "Brad Pitt",        role: "Gerry Lane",        img: bradpitt },
    { name: "Mireille Enos",    role: "Karin Lane",        img: mireilleenos },
    { name: "Daniella Kertesz", role: "Segen",             img: danielakertesz },
    { name: "James Badge Dale", role: "Captain Speke",     img: jamesbadgedale },
    { name: "Matthew Fox",      role: "Parajumper",        img: matthewfox },
    { name: "David Morse",      role: "Former CIA Agent",  img: davidmorse }
  ]
},

thetomorrowwar: {
  title: "The Tomorrow War",
  director: "Chris McKay",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2021", "2H 18M", "IMDb 6.5", "PG-13"],
  overview:
    "A family man is drafted to fight in a future war where the fate of humanity relies on his ability to confront the past. To save the world, he must recruit his estranged father and a team of soldiers to take on a deadly alien species.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1ICgmo6uCd9SKKIxBrJOzglfhKjahngiK/view?usp=sharing",

  accent: "76, 180, 224",
  theme: {
    buttonColor: "#2a9ad0",
    buttonGlow: "rgba(70, 180, 230, 0.5)",
    lineColor: "#f08a60",
    backHover: "#2a9ad0",
    castHover: "#f08a60",
    cardHover: "#f08a60",
    playHover: "#f08a60",
    cautionColor: "#f6a888",
    textColor: "#e8eef2",
    castRoleColor: "#8fa0ac",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 10, 14, 0.94) 0%, rgba(8, 10, 14, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 138, 96, 0.22) 0%, transparent 55%), linear-gradient(160deg, #222e38 0%, #07090c 100%)",
    castBackground: "linear-gradient(180deg, #07090c 0%, #161e26 100%)",
    reviewsBackground: "linear-gradient(180deg, #161e26 0%, #26303a 60%, #5a2c24 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591810/the_tomorrow_war_xdi2s1.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594705/the_tomorrow_war_poster_q4vq4u.jpg",


trailers: [
  {
    id: "QPistcpGB8o",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/QPistcpGB8o/hqdefault.jpg"
  },
  {
    id: "RQjEbkV-9ZM",
    alt: "Final Trailer",
    thumb: "https://img.youtube.com/vi/RQjEbkV-9ZM/hqdefault.jpg"
  }
],


  cast: [
    { name: "Chris Pratt",       role: "Dan Forester",     img: chrispratt },
    { name: "Yvonne Strahovski", role: "Colonel Forester", img: yvonnestrahovski },
    { name: "J.K. Simmons",      role: "James Forester",   img: jksimmons },
    { name: "Betty Gilpin",      role: "Emmy",             img: bettygilpin },
    { name: "Sam Richardson",    role: "Charlie",          img: samrichardson },
    { name: "Edwin Hodge",       role: "Dorian",           img: edwinhodge }
  ]
},

justiceleaguesnyder: {
  title: "Zack Snyder's Justice League",
  director: "Zack Snyder",
  genres: ["Action", "Adventure", "Fantasy", "Sci-Fi"],
  pills: ["2021", "4H 2M", "IMDb 8.0", "R"],
  overview:
    "Determined to ensure Superman's ultimate sacrifice was not in vain, Bruce Wayne aligns forces with Diana Prince with plans to recruit a team of metahumans to protect the world from an approaching threat of catastrophic proportions.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1t_1bOYM3RPQq44yFMd-qiIjM032qOtWd/view?usp=sharing",

  accent: "150, 156, 168",
  theme: {
    buttonColor: "#a81e26",
    buttonGlow: "rgba(200, 36, 44, 0.5)",
    lineColor: "#b8bcc6",
    backHover: "#a81e26",
    castHover: "#b8bcc6",
    cardHover: "#b8bcc6",
    playHover: "#d42a32",
    cautionColor: "#cfd2da",
    textColor: "#ececee",
    castRoleColor: "#8e929c",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 2, 4, 0.96) 0%, rgba(2, 2, 4, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(184, 188, 198, 0.16) 0%, transparent 55%), linear-gradient(160deg, #20222a 0%, #020203 100%)",
    castBackground: "linear-gradient(180deg, #020203 0%, #121318 100%)",
    reviewsBackground: "linear-gradient(180deg, #121318 0%, #1e2028 60%, #3a1418 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594801/zack_zynder_bk8dyy.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794762054/Justice_League_l2hfgz.jpg",


trailers: [
  {
    id: "oTXrl8H6luI",
    alt: "Official Teaser Trailer",
    thumb: "https://img.youtube.com/vi/oTXrl8H6luI/hqdefault.jpg"
  },
  {
    id: "ui37YKQ9AC4",
    alt: "Official Trailer - Warner Bros.",
    thumb: "https://img.youtube.com/vi/ui37YKQ9AC4/hqdefault.jpg"
  },
  {
    id: "3sU6JGZAxv4",
    alt: "Official Trailer - The Bell's Been Rung",
    thumb: "https://img.youtube.com/vi/3sU6JGZAxv4/hqdefault.jpg"
  }
],


  cast: [
    { name: "Ben Affleck",    role: "Bruce Wayne / Batman",     img: benaffleck },
    { name: "Henry Cavill",   role: "Clark Kent / Superman",    img: henrycavill },
    { name: "Gal Gadot",      role: "Diana Prince / Wonder Woman", img: galgadot },
    { name: "Ezra Miller",    role: "Barry Allen / Flash",      img: ezramiller },
    { name: "Jason Momoa",    role: "Arthur Curry / Aquaman",   img: jasonmomoa },
    { name: "Ray Fisher",     role: "Victor Stone / Cyborg",    img: rayfisher },
    { name: "Amy Adams",      role: "Lois Lane",                img: amyadams },
    { name: "Jeremy Irons",   role: "Alfred Pennyworth",        img: jeremyirons },
    { name: "Ciarán Hinds",   role: "Steppenwolf",              img: ciaranhinds },
    { name: "Diane Lane",     role: "Martha Kent",              img: dianelane }
  ]
},

thebatman: {
  title: "The Batman",
  director: "Matt Reeves",
  genres: ["Action", "Crime", "Drama"],
  pills: ["2022", "2H 56M", "IMDb 7.8", "PG-13"],
  overview:
    "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption and question his family's involvement.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1LhPGhhJuxhbz_Rp_90IgEvjIiPuVvM2p/view?usp=sharing",

  accent: "232, 90, 28",
  theme: {
    buttonColor: "#d4401a",
    buttonGlow: "rgba(240, 90, 30, 0.58)",
    lineColor: "#f0a040",
    backHover: "#d4401a",
    castHover: "#f0a040",
    cardHover: "#f0a040",
    playHover: "#e8581c",
    cautionColor: "#f6b868",
    textColor: "#f6eadc",
    castRoleColor: "#b49880",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(18, 6, 2, 0.94) 0%, rgba(18, 6, 2, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 160, 64, 0.26) 0%, transparent 55%), linear-gradient(160deg, #4a1a08 0%, #0c0402 100%)",
    castBackground: "linear-gradient(180deg, #0c0402 0%, #2c1006 100%)",
    reviewsBackground: "linear-gradient(180deg, #2c1006 0%, #4a1a08 60%, #7a1c10 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794578348/batman_begins_ognmwv.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591735/The_Batman_poster_o2dz4b.jpg",


trailers: [
  {
    id: "NLOp_6uPccQ",
    alt: "Official DC FanDome Teaser",
    thumb: "https://img.youtube.com/vi/NLOp_6uPccQ/hqdefault.jpg"
  },
  {
    id: "mqqft2x_Aa4",
    alt: "Official Main Trailer",
    thumb: "https://img.youtube.com/vi/mqqft2x_Aa4/hqdefault.jpg"
  },
  {
    id: "AFjmruxAAD0",
    alt: "Funeral Scene - Movie Clip",
    thumb: "https://img.youtube.com/vi/AFjmruxAAD0/hqdefault.jpg"
  }
],

  cast: [
    { name: "Robert Pattinson", role: "Bruce Wayne / Batman",  img: robertpattinson },
    { name: "Zoë Kravitz",      role: "Selina Kyle",           img: zoekravitz },
    { name: "Paul Dano",        role: "Edward Nashton / Riddler", img: pauldano },
    { name: "Jeffrey Wright",   role: "Lt. James Gordon",      img: jeffreywright },
    { name: "Colin Farrell",    role: "Oz / Penguin",          img: colinfarrell },
    { name: "John Turturro",    role: "Carmine Falcone",       img: johnturturro },
    { name: "Andy Serkis",      role: "Alfred Pennyworth",     img: andyserkis }
  ]
},

batmanbegins: {
  title: "Batman Begins",
  director: "Christopher Nolan",
  genres: ["Action", "Crime", "Drama"],
  pills: ["2005", "2H 20M", "IMDb 8.2", "PG-13"],
  overview:
    "After witnessing his parents' murder, Bruce Wayne travels the world and trains with the League of Shadows. He returns to Gotham as Batman to fight the criminals and corruption that have gripped the city.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/10apYpqoVkds9broO-hn8_ib6AamPW5GP/view?usp=sharing",

  accent: "216, 140, 40",
  theme: {
    buttonColor: "#c47a1c",
    buttonGlow: "rgba(224, 150, 44, 0.55)",
    lineColor: "#e8b060",
    backHover: "#c47a1c",
    castHover: "#e8b060",
    cardHover: "#e8b060",
    playHover: "#b8321c",
    cautionColor: "#f0c888",
    textColor: "#f2e8d8",
    castRoleColor: "#aa9474",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 8, 2, 0.95) 0%, rgba(14, 8, 2, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 176, 96, 0.24) 0%, transparent 55%), linear-gradient(160deg, #3a2410 0%, #0a0602 100%)",
    castBackground: "linear-gradient(180deg, #0a0602 0%, #261808 100%)",
    reviewsBackground: "linear-gradient(180deg, #261808 0%, #3a2410 60%, #5a2410 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594304/batman_begins_urxnrl.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794645776/Batman_Begins_qihzqh.jpg",


trailers: [
  {
    id: "FiL1_5DWV7Y",
    alt: "Official 4K Trailer",
    thumb: "https://img.youtube.com/vi/FiL1_5DWV7Y/hqdefault.jpg"
  },
  {
    id: "neY2xVmOfUM",
    alt: "Official Trailer #1",
    thumb: "https://img.youtube.com/vi/neY2xVmOfUM/hqdefault.jpg"
  },
  {
    id: "uLx6el5dCwA",
    alt: "Tumbler Chase - Movie Clip",
    thumb: "https://img.youtube.com/vi/uLx6el5dCwA/hqdefault.jpg"
  }
],
  cast: [
    { name: "Christian Bale",  role: "Bruce Wayne / Batman",      img: christianbale },
    { name: "Michael Caine",   role: "Alfred Pennyworth",         img: michaelcaine },
    { name: "Liam Neeson",     role: "Henri Ducard",              img: liamneeson },
    { name: "Katie Holmes",    role: "Rachel Dawes",              img: katieholmes },
    { name: "Gary Oldman",     role: "Sgt. James Gordon",         img: garyoldman },
    { name: "Morgan Freeman",  role: "Lucius Fox",                img: morganfreeman },
    { name: "Cillian Murphy",  role: "Dr. Jonathan Crane",        img: cillianmurphy },
    { name: "Tom Wilkinson",   role: "Carmine Falcone",           img: tomwilkinson },
    { name: "Rutger Hauer",    role: "William Earle",             img: rutgerhauer },
    { name: "Ken Watanabe",    role: "Ra's al Ghul",              img: kenwatanabe }
  ]
},

pursuitofhappyness: {
  title: "The Pursuit of Happyness",
  director: "Gabriele Muccino",
  genres: ["Biography", "Drama"],
  pills: ["2006", "1H 57M", "IMDb 8.0", "PG-13"],
  overview:
    "A struggling salesman takes custody of his son as he's poised to begin a life-changing professional career, while battling homelessness and the hardships of making a better future for them both.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1BZNMax1PNu45Izw442hgOcg7S3Wbh3Sa/view?usp=sharing",

  accent: "70, 140, 220",
  theme: {
    buttonColor: "#3f86d0",
    buttonGlow: "rgba(70, 140, 225, 0.52)",
    lineColor: "#f0a850",
    backHover: "#3f86d0",
    castHover: "#f0a850",
    cardHover: "#f0a850",
    playHover: "#e08a30",
    cautionColor: "#f6c07e",
    textColor: "#ecf1f8",
    castRoleColor: "#90a2bc",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 10, 22, 0.93) 0%, rgba(6, 10, 22, 0.38) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 168, 80, 0.22) 0%, transparent 55%), linear-gradient(160deg, #1a2c4a 0%, #060810 100%)",
    castBackground: "linear-gradient(180deg, #060810 0%, #121c32 100%)",
    reviewsBackground: "linear-gradient(180deg, #121c32 0%, #20304e 60%, #4a2a2c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594700/the_pursuit_of_happyness_ayuf1n.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594701/the_pursuit_of_happyness_poster_swdhrs.jpg",


trailers: [
  {
    id: "_ogkBiqPONA",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/_ogkBiqPONA/hqdefault.jpg"
  },
  {
    id: "7guyl6_7sBo",
    alt: "Official Trailer - KinoCheck",
    thumb: "https://img.youtube.com/vi/7guyl6_7sBo/hqdefault.jpg"
  }
],

  cast: [
    { name: "Will Smith",      role: "Chris Gardner",         img: willsmith },
    { name: "Jaden Smith",     role: "Christopher Jr.",       img: jadensmith },
    { name: "Thandiwe Newton", role: "Linda",                 img: thandiwenewton },
    { name: "James Karen",     role: "Martin Frohm",          img: jameskaren }
  ]
},

smile2: {
  title: "Smile 2",
  director: "Parker Finn",
  genres: ["Horror", "Mystery", "Thriller"],
  pills: ["2024", "2H 7M", "IMDb 6.7", "R"],
  overview:
    "About to embark on a new world tour, global pop sensation Skye Riley begins experiencing increasingly terrifying and inexplicable events. Overwhelmed by the escalating horrors and the pressures of fame, she is forced to face her dark past to regain control of her life.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1wSXyDfHxWnTTmYp9IxSxhP-JDIJw24nU/view?usp=sharing",

  accent: "224, 20, 28",
  theme: {
    buttonColor: "#e0141c",
    buttonGlow: "rgba(240, 24, 32, 0.6)",
    lineColor: "#d49a84",
    backHover: "#e0141c",
    castHover: "#d49a84",
    cardHover: "#e0141c",
    playHover: "#ff3a3a",
    cautionColor: "#e8b09c",
    textColor: "#f2e6e2",
    castRoleColor: "#a88a80",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 2, 2, 0.96) 0%, rgba(4, 2, 2, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(224, 20, 28, 0.24) 0%, transparent 55%), linear-gradient(160deg, #2e0a0c 0%, #030101 100%)",
    castBackground: "linear-gradient(180deg, #030101 0%, #1a0608 100%)",
    reviewsBackground: "linear-gradient(180deg, #1a0608 0%, #34090c 60%, #6a0e12 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591826/smile_2_xloxew.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594565/smile2_poster_bota0j.jpg",

  trailers: [
    { id: "", alt: "Official Trailer", thumb: "" },
    { id: "", alt: "Trailer Clip 2",   thumb: "" },
    { id: "", alt: "Trailer Clip 3",   thumb: "" }
  ],

  cast: [
    { name: "Naomi Scott",      role: "Skye Riley",      img: naomiscott },
    { name: "Rosemarie DeWitt", role: "Elizabeth",       img: rosemariedewitt },
    { name: "Lukas Gage",       role: "Paul Hudson",     img: lukasgage },
    { name: "Dylan Gelula",     role: "Gemma",           img: dylangelula },
    { name: "Raúl Castillo",    role: "Lewis",           img: raulcastillo }
  ]
},

tronares: {
  title: "Tron: Ares",
  director: "Joachim Rønning",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2025", "1H 59M", "IMDb —", "PG-13"],
  overview:
    "A highly sophisticated program, Ares, is sent from the digital world into the real world on a dangerous mission, marking humankind's first encounter with AI beings.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/103RqerYeJc0eT_T328TVdg86mhwXzrMU/view?usp=sharing",

  accent: "255, 52, 28",
  theme: {
    buttonColor: "#f5301a",
    buttonGlow: "rgba(255, 56, 30, 0.62)",
    lineColor: "#e8b890",
    backHover: "#f5301a",
    castHover: "#e8b890",
    cardHover: "#f5301a",
    playHover: "#ff5a3a",
    cautionColor: "#f0c8a4",
    textColor: "#f4e8e2",
    castRoleColor: "#b09484",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 2, 2, 0.95) 0%, rgba(10, 2, 2, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(255, 52, 28, 0.26) 0%, transparent 55%), linear-gradient(160deg, #3a0c08 0%, #060202 100%)",
    castBackground: "linear-gradient(180deg, #060202 0%, #200806 100%)",
    reviewsBackground: "linear-gradient(180deg, #200806 0%, #3e0e0a 60%, #7a1a10 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794646071/tron_ares_psk1yb.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594756/tron_ares_poster_z0ezdm.jpg",

  trailers: [
    { id: "", alt: "Official Trailer", thumb: "" },
    { id: "", alt: "Trailer Clip 2",   thumb: "" },
    { id: "", alt: "Trailer Clip 3",   thumb: "" }
  ],

  cast: [
    { name: "Jared Leto",       role: "Ares",                  img: jaredleto },
    { name: "Greta Lee",        role: "Eve Kim",               img: gretalee },
    { name: "Evan Peters",      role: "Julian Dillinger",      img: evanpeters },
    { name: "Hasan Minhaj",     role: "Seth Flores",           img: hasanminhaj },
    { name: "Jodie Turner-Smith", role: "Athena",              img: jodieturnersmith },
    { name: "Gillian Anderson", role: "Elisabeth Dillinger",   img: gilliananderson },
    { name: "Jeff Bridges",     role: "Kevin Flynn",           img: jeffbridges }
  ]
},

therunningman: {
  title: "The Running Man",
  director: "Edgar Wright",
  genres: ["Action", "Sci-Fi", "Thriller"],
  pills: ["2025", "2H 13M", "IMDb —", "R"],
  overview:
    "In a dystopian future, desperate and out of options, Ben Richards enters a deadly live reality show where contestants must survive thirty days while being hunted by professional killers, with the whole world watching.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1FB4kDcjqdFFOZ-2TCxHn22PpjD9EmB63/view?usp=sharing",

  accent: "224, 20, 28",
  theme: {
    buttonColor: "#e0141c",
    buttonGlow: "rgba(240, 24, 32, 0.6)",
    lineColor: "#d4a460",
    backHover: "#e0141c",
    castHover: "#d4a460",
    cardHover: "#e0141c",
    playHover: "#ff3a3a",
    cautionColor: "#e8bc84",
    textColor: "#f6e8e4",
    castRoleColor: "#b49286",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(18, 2, 4, 0.94) 0%, rgba(18, 2, 4, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(212, 164, 96, 0.2) 0%, transparent 55%), linear-gradient(160deg, #4a0a10 0%, #0a0203 100%)",
    castBackground: "linear-gradient(180deg, #0a0203 0%, #2c070b 100%)",
    reviewsBackground: "linear-gradient(180deg, #2c070b 0%, #4e0a12 60%, #7a1018 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594714/the_running_man_fam1lw.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794594730/the_running_man_poster_nxorok.jpg",


trailers: [
  {
    id: "KD18ddeFuyM",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/KD18ddeFuyM/hqdefault.jpg"
  },
  {
    id: "_iHJHYjq7XI",
    alt: "Final Trailer",
    thumb: "https://img.youtube.com/vi/_iHJHYjq7XI/hqdefault.jpg"
  }
],

  cast: [
    { name: "Glen Powell",       role: "Ben Richards",      img: glenpowell },
    { name: "Josh Brolin",       role: "Dan Killian",       img: joshbrolin },
    { name: "Colman Domingo",    role: "Bobby T.",          img: colmandomingo },
    { name: "Lee Pace",          role: "Evan McCone",       img: leepace },
    { name: "Michael Cera",      role: "Elton",             img: michaelcera },
    { name: "William H. Macy",   role: "Molie",             img: williamhmacy },
    { name: "Emilia Jones",      role: "Amelia Williams",   img: emiliajones },
    { name: "Jayme Lawson",      role: "Sheila",            img: jaymelawson }
  ]
},


granturismo: {
  title: "Gran Turismo",
  director: "Neill Blomkamp",
  genres: ["Action", "Biography", "Drama", "Sport"],
  pills: ["2023", "2H 14M", "IMDb 7.0", "PG-13"],
  overview:
    "Based on the unbelievable true story of a team of unlikely underdogs - a struggling driver, a retired racer and an idealistic motorsport executive - who risked it all to take on the most elite sport in the world.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1lVTg9X9iJ4D7Smso-08rOQx4grkGa9tA/view?usp=sharing",

  accent: "232, 90, 36",
  theme: {
    buttonColor: "#d8281e",
    buttonGlow: "rgba(232, 48, 36, 0.55)",
    lineColor: "#f0a030",
    backHover: "#d8281e",
    castHover: "#f0a030",
    cardHover: "#f0a030",
    playHover: "#2a68c8",
    cautionColor: "#f6bc62",
    textColor: "#f2ece6",
    castRoleColor: "#a89c92",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 8, 12, 0.94) 0%, rgba(10, 8, 12, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 160, 48, 0.24) 0%, transparent 55%), linear-gradient(160deg, #2e2230 0%, #08060a 100%)",
    castBackground: "linear-gradient(180deg, #08060a 0%, #1c1620 100%)",
    reviewsBackground: "linear-gradient(180deg, #1c1620 0%, #2e1e1c 60%, #6a2418 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794663889/gran-turismo-8k-3840x2160-12050_d56kka.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794663890/GRAND_TURISMO_jsbydv.jpg",


trailers: [
  {
    id: "GVPzGBvPrzw",
    alt: "Official Trailer - Sony Pictures",
    thumb: "https://img.youtube.com/vi/GVPzGBvPrzw/hqdefault.jpg"
  },
  {
    id: "w0Qkomt4EXE",
    alt: "Official Trailer - Sony Pictures India",
    thumb: "https://img.youtube.com/vi/w0Qkomt4EXE/hqdefault.jpg"
  }
],


  cast: [
    { name: "Archie Madekwe",        role: "Jann Mardenborough",   img: archiemadekwe },
    { name: "David Harbour",         role: "Jack Salter",          img: davidharbour },
    { name: "Orlando Bloom",         role: "Danny Moore",          img: orlandobloom },
    { name: "Darren Barnet",         role: "Matty Davis",          img: darrenbarnet },
    { name: "Geri Halliwell Horner", role: "Lesley Mardenborough", img: gerihalliwell },
    { name: "Djimon Hounsou",        role: "Steve Mardenborough",  img: djimonhounsou },
    { name: "Takehiro Hira",         role: "Kazunori Yamauchi",    img: takehirohira }
  ]
},

thirteenghosts: {
  title: "Thir13en Ghosts",
  director: "Steve Beck",
  genres: ["Fantasy", "Horror", "Mystery"],
  pills: ["2001", "1H 31M", "IMDb 5.6", "R"],
  overview:
    "A family inherits a mysterious glass house from an eccentric uncle, only to discover it is a prison for twelve vengeful ghosts. Trapped inside, they must survive the night as the spirits are unleashed.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1thyfEbUxBCN20jr93lw_-S9z4Kmt7uGl/view?usp=sharing",

  accent: "210, 60, 30",
  theme: {
    buttonColor: "#b81c1c",
    buttonGlow: "rgba(210, 36, 28, 0.55)",
    lineColor: "#d88a28",
    backHover: "#b81c1c",
    castHover: "#d88a28",
    cardHover: "#d88a28",
    playHover: "#e03a2c",
    cautionColor: "#eaa850",
    textColor: "#f0e4d8",
    castRoleColor: "#a48a76",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 2, 2, 0.96) 0%, rgba(4, 2, 2, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(216, 138, 40, 0.2) 0%, transparent 55%), linear-gradient(160deg, #36160c 0%, #040201 100%)",
    castBackground: "linear-gradient(180deg, #040201 0%, #1e0e08 100%)",
    reviewsBackground: "linear-gradient(180deg, #1e0e08 0%, #36160c 60%, #5a1410 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794663908/42830673_i7wss8.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794663910/471611392250537674_cbr8qa.jpg",

  trailers: [
    { id: "", alt: "Official Trailer", thumb: "" },
    { id: "", alt: "Trailer Clip 2",   thumb: "" },
    { id: "", alt: "Trailer Clip 3",   thumb: "" }
  ],

  cast: [
    { name: "Tony Shalhoub",     role: "Arthur Kriticos",   img: tonyshalhoub },
    { name: "Embeth Davidtz",    role: "Kalina",            img: embethdavidtz },
    { name: "Matthew Lillard",   role: "Dennis Rafkin",     img: matthewlilliard },
    { name: "Shannon Elizabeth", role: "Kathy Kriticos",    img: shannonelizabeth },
    { name: "F. Murray Abraham", role: "Cyrus Kriticos",    img: fmurrayabraham },
    { name: "Rah Digga",         role: "Maggie",            img: rahdigga },
    { name: "J.R. Bourne",       role: "Ben Moss",          img: jrbourne },
    { name: "Alec Roberts",      role: "Bobby Kriticos",    img: alecroberts }
  ]
},
dune: {
  title: "Dune",
  director: "Denis Villeneuve",
  genres: ["Action", "Adventure", "Drama", "Sci-Fi"],
  pills: ["2021", "2H 35M", "IMDb 8.0", "PG-13"],
  overview:
    "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1SBD4Z4knmwTGATFWBsJ7m8hHYIKIzssT/view?usp=sharing",


  accent: "74, 150, 152",
  theme: {
    buttonColor: "#2f8a90",
    buttonGlow: "rgba(70, 170, 176, 0.5)",
    lineColor: "#c8985a",
    backHover: "#2f8a90",
    castHover: "#c8985a",
    cardHover: "#c8985a",
    playHover: "#d8a860",
    cautionColor: "#dcb078",
    textColor: "#e8f0ee",
    castRoleColor: "#8aa4a2",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 18, 20, 0.94) 0%, rgba(6, 18, 20, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(200, 152, 90, 0.22) 0%, transparent 55%), linear-gradient(160deg, #1c4448 0%, #040a0b 100%)",
    castBackground: "linear-gradient(180deg, #040a0b 0%, #0e2628 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e2628 0%, #1a3c40 60%, #5a4020 100%)"
  },

  hero: "dune.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794663870/Dune_2021_yew4l5.jpg",


trailers: [
  {
    id: "n9xhJrPXop4",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/n9xhJrPXop4/hqdefault.jpg"
  },
  {
    id: "w0HgHet0sxg",
    alt: "Official Final Trailer",
    thumb: "https://img.youtube.com/vi/w0HgHet0sxg/hqdefault.jpg"
  }
],

  cast: [
    { name: "Timothée Chalamet",     role: "Paul Atreides",           img: timotheechalamet },
    { name: "Rebecca Ferguson",      role: "Lady Jessica",            img: rebeccaferguson },
    { name: "Oscar Isaac",           role: "Duke Leto Atreides",      img: oscarisaac },
    { name: "Josh Brolin",           role: "Gurney Halleck",          img: joshbrolin },
    { name: "Jason Momoa",           role: "Duncan Idaho",            img: jasonmomoa },
    { name: "Zendaya",               role: "Chani",                   img: zendaya },
    { name: "Javier Bardem",         role: "Stilgar",                 img: javierbardem },
    { name: "Stellan Skarsgård",     role: "Baron Harkonnen",         img: stellanskarsgard },
    { name: "Dave Bautista",         role: "Glossu Rabban",           img: davebautista },
    { name: "Charlotte Rampling",    role: "Reverend Mother Mohiam",  img: charlotterampling },
    { name: "Sharon Duncan-Brewster", role: "Liet-Kynes",             img: sharonduncanbrewster }
  ]
},

dune2: {
  title: "Dune: Part Two",
  director: "Denis Villeneuve",
  genres: ["Action", "Adventure", "Drama", "Sci-Fi"],
  pills: ["2024", "2H 46M", "IMDb 8.5", "PG-13"],
  overview:
    "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "  https://drive.google.com/file/d/1NIpUg0EIgFI2MiI1WQ6yFdkB166ThdhD/view?usp=sharing",

  accent: "236, 120, 40",
  theme: {
    buttonColor: "#e0701e",
    buttonGlow: "rgba(244, 130, 44, 0.58)",
    lineColor: "#f4b840",
    backHover: "#e0701e",
    castHover: "#f4b840",
    cardHover: "#f4b840",
    playHover: "#f4b840",
    cautionColor: "#f8cc70",
    textColor: "#f8ece0",
    castRoleColor: "#c0a088",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(22, 6, 12, 0.94) 0%, rgba(22, 6, 12, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(244, 184, 64, 0.26) 0%, transparent 55%), linear-gradient(160deg, #4a1c10 0%, #0c0406 100%)",
    castBackground: "linear-gradient(180deg, #0c0406 0%, #2c0e0c 100%)",
    reviewsBackground: "linear-gradient(180deg, #2c0e0c 0%, #4a1c10 60%, #6a2a1c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794663885/wp12601113-dune-part-2-4k-wallpapers_qfz6n4.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794663871/Dune_2_Film_Poster_qqzzqa.jpg",


trailers: [
  {
    id: "Way9Dexny3w",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/Way9Dexny3w/hqdefault.jpg"
  },
  {
    id: "_YUzQa_1RCE",
    alt: "Official Trailer 2",
    thumb: "https://img.youtube.com/vi/_YUzQa_1RCE/hqdefault.jpg"
  }
],

  cast: [
    { name: "Timothée Chalamet",   role: "Paul Atreides",           img: timotheechalamet },
    { name: "Zendaya",             role: "Chani",                   img: zendaya },
    { name: "Rebecca Ferguson",    role: "Lady Jessica",            img: rebeccaferguson },
    { name: "Josh Brolin",         role: "Gurney Halleck",          img: joshbrolin },
    { name: "Austin Butler",       role: "Feyd-Rautha",             img: austinbutler },
    { name: "Florence Pugh",       role: "Princess Irulan",         img: florencepugh },
    { name: "Dave Bautista",       role: "Glossu Rabban",           img: davebautista },
    { name: "Christopher Walken",  role: "Emperor Shaddam IV",      img: christopherwalken },
    { name: "Léa Seydoux",         role: "Lady Margot Fenring",     img: leaseydoux },
    { name: "Souheila Yacoub",     role: "Shishakli",               img: souheilayacoub },
    { name: "Stellan Skarsgård",   role: "Baron Harkonnen",         img: stellanskarsgard },
    { name: "Charlotte Rampling",  role: "Reverend Mother Mohiam",  img: charlotterampling },
    { name: "Javier Bardem",       role: "Stilgar",                 img: javierbardem }
  ]
},
readyplayerone: {
  title: "Ready Player One",
  director: "Steven Spielberg",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2018", "2H 20M", "IMDb 7.4", "PG-13"],
  overview:
    "When the creator of a popular video game system dies, a virtual contest is created to find a successor. A teenager from the slums enters the hunt for the hidden Easter egg that will give the winner control of the OASIS and a massive fortune.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1OqUsViWx_SFruRWojAygEEwpAeTXD3hC/view?usp=sharing",

  accent: "52, 110, 240",
  theme: {
    buttonColor: "#2a62e8",
    buttonGlow: "rgba(60, 120, 255, 0.58)",
    lineColor: "#d050e8",
    backHover: "#2a62e8",
    castHover: "#d050e8",
    cardHover: "#d050e8",
    playHover: "#e060f0",
    cautionColor: "#e48af4",
    textColor: "#e8ecfc",
    castRoleColor: "#96a0cc",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 6, 28, 0.94) 0%, rgba(6, 6, 28, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(208, 80, 232, 0.24) 0%, transparent 55%), linear-gradient(160deg, #1a2070 0%, #05051c 100%)",
    castBackground: "linear-gradient(180deg, #05051c 0%, #0e1250 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e1250 0%, #261a68 60%, #5a1a6a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794760694/323078-2048x1152-desktop-hd-ready-player-one-background-photo_pcyk2x.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794663891/Ready_Player_One_2018_Poster_yqjg6f.jpg",


trailers: [
  {
    id: "cSp1dM2Vj48",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/cSp1dM2Vj48/hqdefault.jpg"
  },
  {
    id: "D_eZxSYRhco",
    alt: "Come With Me - Official Trailer",
    thumb: "https://img.youtube.com/vi/D_eZxSYRhco/hqdefault.jpg"
  }
],
  cast: [
    { name: "Tye Sheridan",    role: "Wade Watts / Parzival",   img: tyesheridan },
    { name: "Olivia Cooke",    role: "Samantha / Art3mis",      img: oliviacooke },
    { name: "Ben Mendelsohn",  role: "Nolan Sorrento",          img: benmendelsohn },
    { name: "Lena Waithe",     role: "Helen / Aech",            img: lenawaithe },
    { name: "T.J. Miller",     role: "i-R0k",                   img: tjmiller },
    { name: "Simon Pegg",      role: "Ogden Morrow",            img: simonpegg },
    { name: "Mark Rylance",    role: "James Halliday",          img: markrylance },
    { name: "Win Morisaki",    role: "Daito",                   img: winmorisaki },
    { name: "Philip Zhao",     role: "Sho",                     img: philipzhao }
  ]
},
heartofthebeast: {
  title: "Heart of the Beast",
  director: "David Ayer",
  genres: ["Action", "Adventure", "Thriller"],
  pills: ["2026", "—", "IMDb 7.4", "—"],
  overview:
    "After his small plane crashes in the Alaskan wilderness, a former Special Forces officer must find his way back to civilization with his combat dog, facing predators, harsh terrain and his own personal struggles.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1HIfHJmqOPebMQLJTtIOEMAOoHgnZGYM0/view?usp=sharing",

  accent: "196, 70, 48",
  theme: {
    buttonColor: "#c0402c",
    buttonGlow: "rgba(212, 70, 48, 0.52)",
    lineColor: "#d8b862",
    backHover: "#c0402c",
    castHover: "#d8b862",
    cardHover: "#d8b862",
    playHover: "#d8b862",
    cautionColor: "#e6cc84",
    textColor: "#eef0e8",
    castRoleColor: "#98a498",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 14, 14, 0.94) 0%, rgba(6, 14, 14, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(216, 184, 98, 0.2) 0%, transparent 55%), linear-gradient(160deg, #1c3a3a 0%, #050b0b 100%)",
    castBackground: "linear-gradient(180deg, #050b0b 0%, #0f2224 100%)",
    reviewsBackground: "linear-gradient(180deg, #0f2224 0%, #1c3a3a 60%, #4a2a20 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794677612/1412864_mhjl4o.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794677597/Heart_of_the_Beast_ldok2z.jpg",



trailers: [
  {
    id: "cSp1dM2Vj48",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/cSp1dM2Vj48/hqdefault.jpg"
  },
  {
    id: "D_eZxSYRhco",
    alt: "Come With Me - Official Trailer",
    thumb: "https://img.youtube.com/vi/D_eZxSYRhco/hqdefault.jpg"
  }
],
  cast: [
    { name: "Brad Pitt",    role: "James Belmont",  img: bradpitt },
    { name: "J.K. Simmons", role: "Cast",           img: jksimmons },
    { name: "Anna Lambe",   role: "Cast",           img: annalambe }
  ]
},
theodyssey: {
  title: "The Odyssey",
  director: "Christopher Nolan",
  genres: ["Action", "Adventure", "Drama", "Fantasy"],
  pills: ["2026", "2H 53M", "IMDb 8.4", "R"],
  overview:
    "After the fall of Troy, the warrior Odysseus embarks on a perilous decade-long journey to return home to Ithaca, facing gods, monsters and temptation while his family fights to hold his kingdom together in his absence.",
  language:"English",

  watchLink: "https://drive.google.com/file/d/1KZ3qZOx2O5F-Fll9zxJYDHF_Fsbu21Oz/view?usp=sharing",

  accent: "190, 44, 30",
  theme: {
    buttonColor: "#b8281e",
    buttonGlow: "rgba(208, 48, 34, 0.55)",
    lineColor: "#d8a050",
    backHover: "#b8281e",
    castHover: "#d8a050",
    cardHover: "#4a86ac",
    playHover: "#4a86ac",
    cautionColor: "#e6bc7a",
    textColor: "#eee8e2",
    castRoleColor: "#a09084",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 6, 8, 0.95) 0%, rgba(8, 6, 8, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(216, 128, 60, 0.24) 0%, transparent 55%), linear-gradient(160deg, #1c2a3a 0%, #06070a 100%)",
    castBackground: "linear-gradient(180deg, #06070a 0%, #121a26 100%)",
    reviewsBackground: "linear-gradient(180deg, #121a26 0%, #2a2230 60%, #5a2418 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794760702/odysseus-matt-damon-3840x2160-26432_1_ecrpht.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794591742/the_Odyssey_poster_pksgan.jpg",


trailers: [
  {
    id: "l54pzz3-Yl8",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/l54pzz3-Yl8/hqdefault.jpg"
  },
  {
    id: "f_bKjZeJBBI",
    alt: "Official New Trailer",
    thumb: "https://img.youtube.com/vi/f_bKjZeJBBI/hqdefault.jpg"
  }
],
  cast: [
    { name: "Matt Damon",        role: "Odysseus",      img: mattdamon },
    { name: "Anne Hathaway",     role: "Penelope",      img: annehathaway },
    { name: "Tom Holland",       role: "Telemachus",    img: tomholland },
    { name: "Robert Pattinson",  role: "Antinous",      img: robertpattinson },
    { name: "Charlize Theron",   role: "Calypso",       img: charlizetheron },
    { name: "Zendaya",           role: "Athena",        img: zendaya },
    { name: "Samantha Morton",   role: "Circe",         img: samanthamorton },
    { name: "Lupita Nyong'o",    role: "Helen of Troy", img: lupitanyongo },
    { name: "Jon Bernthal",      role: "Cast",          img: jonbernthal }
  ]
},
yourname: {
  title: "Your Name",
  director: "Makoto Shinkai",
  genres: ["Animation", "Drama", "Fantasy", "Romance", "Anime"],
  pills: ["2016", "1H 46M", "IMDb 8.4", "PG"],
  overview:
    "Two strangers find themselves linked in a bizarre way. When a connection forms, will distance be the only thing to keep them apart? A high school girl in a rural town and a boy in Tokyo mysteriously begin swapping bodies.",
  language: "Dual Audio (Japanese, english)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1Dfi-tNn8P9N2jC1wgbP9q3i_sQ4BbjgB/view?usp=sharing",

  accent: "56, 150, 240",
  theme: {
    buttonColor: "#2a7ad8",
    buttonGlow: "rgba(56, 160, 248, 0.55)",
    lineColor: "#f0987a",
    backHover: "#2a7ad8",
    castHover: "#f0987a",
    cardHover: "#f0987a",
    playHover: "#c85ad8",
    cautionColor: "#f6b49a",
    textColor: "#e8ecfa",
    castRoleColor: "#98a0c8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 8, 28, 0.94) 0%, rgba(6, 8, 28, 0.38) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 152, 122, 0.24) 0%, transparent 55%), linear-gradient(160deg, #1a2468 0%, #05061c 100%)",
    castBackground: "linear-gradient(180deg, #05061c 0%, #0e1448 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e1448 0%, #2a1c62 60%, #6a2c58 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794760007/619644_gsyaou.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794759975/Your_Name_Movie_Poster___Chinese_Animated_Movie_2016_e6ynq0.jpg",


trailers: [
  {
    id: "xU47nhruN-Q",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/xU47nhruN-Q/hqdefault.jpg"
  },
  {
    id: "NooIc3dW4sY",
    alt: "English Dub Trailer",
    thumb: "https://img.youtube.com/vi/NooIc3dW4sY/hqdefault.jpg"
  }
],

  cast: [
    { name: "Ryunosuke Kamiki",  role: "Taki Tachibana (voice)",    img: ryunosukekamiki },
    { name: "Mone Kamishiraishi", role: "Mitsuha Miyamizu (voice)", img: monekamishiraishi },
    { name: "Ryo Narita",        role: "Katsuhiko Teshigawara (voice)", img: ryonarita },
    { name: "Aoi Yuki",          role: "Sayaka Natori (voice)",     img: aoiyuki },
    { name: "Nobunaga Shimazaki", role: "Tsukasa Fujii (voice)",    img: nobunagashimazaki },
    { name: "Masami Nagasawa",   role: "Miki Okudera (voice)",      img: masaminagasawa },
    { name: "Etsuko Ichihara",   role: "Hitoha Miyamizu (voice)",   img: etsukoichihara }
  ]
},
manchesterbythesea: {
  title: "Manchester by the Sea",
  director: "Kenneth Lonergan",
  genres: ["Drama"],
  pills: ["2016", "2H 17M", "IMDb 7.8", "R"],
  overview:
    "A depressed uncle is asked to take care of his teenage nephew after the boy's father dies, forcing him to return to the Massachusetts town and the past he left behind.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/17QGczCJLW09OaQ6QdWHybgrWZSdwJFVy/view?usp=sharing",

  accent: "96, 140, 176",
  theme: {
    buttonColor: "#4a7a9c",
    buttonGlow: "rgba(100, 150, 190, 0.5)",
    lineColor: "#b8503e",
    backHover: "#4a7a9c",
    castHover: "#b8503e",
    cardHover: "#b8503e",
    playHover: "#6a9cc0",
    cautionColor: "#d08a7a",
    textColor: "#e8eef2",
    castRoleColor: "#8a9aa8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 12, 16, 0.94) 0%, rgba(8, 12, 16, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(184, 80, 62, 0.18) 0%, transparent 55%), linear-gradient(160deg, #26343e 0%, #07090c 100%)",
    castBackground: "linear-gradient(180deg, #07090c 0%, #16202a 100%)",
    reviewsBackground: "linear-gradient(180deg, #16202a 0%, #243442 60%, #3a2a2c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795083916/807326_ovbinn.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795083918/Manchester_by_the_Sea_wonkqr.jpg",


trailers: [
  {
    id: "obdkk_sYQNI",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/obdkk_sYQNI/hqdefault.jpg"
  }
],

  cast: [
    { name: "Casey Affleck",     role: "Lee Chandler",     img: caseyaffleck },
    { name: "Michelle Williams", role: "Randi",            img: michellewilliams },
    { name: "Kyle Chandler",     role: "Joe Chandler",     img: kylechandler },
    { name: "Lucas Hedges",      role: "Patrick Chandler", img: lucashedges },
    { name: "Gretchen Mol",      role: "Elise",            img: gretchenmol }
  ]
},

thegrayman: {
  title: "The Gray Man",
  director: "Anthony Russo, Joe Russo",
  genres: ["Action", "Thriller"],
  pills: ["2022", "2H 2M", "IMDb 6.5", "PG-13"],
  overview:
    "When the CIA's most skilled operative, whose true identity is known to no one, accidentally uncovers dark agency secrets, a psychopathic former colleague puts a bounty on his head, setting off a global manhunt.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1SprKtBvGEB0XVhUyH3M9RTTInPPtUx9H/view?usp=sharing",

  accent: "236, 100, 32",
  theme: {
    buttonColor: "#e0601c",
    buttonGlow: "rgba(244, 110, 36, 0.58)",
    lineColor: "#4a9acc",
    backHover: "#e0601c",
    castHover: "#4a9acc",
    cardHover: "#4a9acc",
    playHover: "#f4b030",
    cautionColor: "#f6b074",
    textColor: "#f0eae4",
    castRoleColor: "#a0a2ae",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 10, 18, 0.94) 0%, rgba(6, 10, 18, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(244, 176, 48, 0.22) 0%, transparent 55%), linear-gradient(160deg, #123048 0%, #05080e 100%)",
    castBackground: "linear-gradient(180deg, #05080e 0%, #0c1c2e 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c1c2e 0%, #1a3a52 60%, #6a3014 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795082829/3782603_kftctw.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795082830/The_gray_man_2022_-_Joe_Russo_Anthony_Russo_1_zrmhqy.jpg",

 
trailers: [
  {
    id: "BmllggGO4pM",
    alt: "Official Trailer - Netflix",
    thumb: "https://img.youtube.com/vi/BmllggGO4pM/hqdefault.jpg"
  },
  {
    id: "c1ICmUAe92E",
    alt: "Official Trailer - Netflix India",
    thumb: "https://img.youtube.com/vi/c1ICmUAe92E/hqdefault.jpg"
  }
],
  cast: [
    { name: "Ryan Gosling",       role: "Court Gentry / Sierra Six", img: ryangosling },
    { name: "Chris Evans",        role: "Lloyd Hansen",              img: chrisevans },
    { name: "Ana de Armas",       role: "Dani Miranda",              img: anadearmas },
    { name: "Billy Bob Thornton", role: "Donald Fitzroy",            img: billybobthornton },
    { name: "Jessica Henwick",    role: "Suzanne Brewer",            img: jessicahenwick },
    { name: "Regé-Jean Page",     role: "Denny Carmichael",          img: regejeanpage },
    { name: "Wagner Moura",       role: "Laszlo Sosa",               img: wagnermoura },
    { name: "Julia Butters",      role: "Claire Fitzroy",            img: juliabutters },
    { name: "Dhanush",            role: "Avik San",                  img: dhanush },
    { name: "Alfre Woodard",      role: "Margaret Cahill",           img: alfrewoodard }
  ]
},

tenet: {
  title: "Tenet",
  director: "Christopher Nolan",
  genres: ["Action", "Sci-Fi", "Thriller"],
  pills: ["2020", "2H 30M", "IMDb 7.3", "PG-13"],
  overview:
    "Armed with only one word, Tenet, and fighting for the survival of the entire world, a Protagonist journeys through a twilight world of international espionage on a mission that will unfold in something beyond real time.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1JjEyCfnPpFiodd_IyNTa2gUXxFpR2MkF/view?usp=sharing",

  accent: "72, 140, 160",
  theme: {
    buttonColor: "#3a7a90",
    buttonGlow: "rgba(70, 150, 176, 0.52)",
    lineColor: "#e8803a",
    backHover: "#3a7a90",
    castHover: "#e8803a",
    cardHover: "#e8803a",
    playHover: "#c84a4a",
    cautionColor: "#f0a874",
    textColor: "#e8eef0",
    castRoleColor: "#8c9eaa",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 10, 14, 0.94) 0%, rgba(6, 10, 14, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 128, 58, 0.2) 0%, transparent 55%), linear-gradient(160deg, #1c3640 0%, #05080a 100%)",
    castBackground: "linear-gradient(180deg, #05080a 0%, #101e26 100%)",
    reviewsBackground: "linear-gradient(180deg, #101e26 0%, #1c3440 60%, #4a2a24 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795083614/1106852_jdqwcb.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795083616/Tenet_movie_poster_2020_onep6g.jpg",


trailers: [
  {
    id: "L3pk_TBkihU",
    alt: "Official New Trailer",
    thumb: "https://img.youtube.com/vi/L3pk_TBkihU/hqdefault.jpg"
  },
  {
    id: "AZGcmvrTX9M",
    alt: "Official Final Trailer",
    thumb: "https://img.youtube.com/vi/AZGcmvrTX9M/hqdefault.jpg"
  },
  {
    id: "8JEv0etfWrk",
    alt: "Opening Scene - Movie Clip",
    thumb: "https://img.youtube.com/vi/8JEv0etfWrk/hqdefault.jpg"
  }
],
  cast: [
    { name: "John David Washington", role: "The Protagonist",   img: johndavidwashington },
    { name: "Robert Pattinson",      role: "Neil",              img: robertpattinson },
    { name: "Elizabeth Debicki",     role: "Kat",               img: elizabethdebicki },
    { name: "Dimple Kapadia",        role: "Priya",             img: dimplekapadia },
    { name: "Michael Caine",         role: "Sir Michael Crosby", img: michaelcaine },
    { name: "Kenneth Branagh",       role: "Andrei Sator",      img: kennethbranagh },
    { name: "Aaron Taylor-Johnson",  role: "Ives",              img: aarontaylorjohnson },
    { name: "Clémence Poésy",        role: "Barbara",           img: clemencepoesy },
    { name: "Himesh Patel",          role: "Mahir",             img: himeshpatel }
  ]
},
companion: {
  title: "Companion",
  director: "Drew Hancock",
  genres: ["Horror", "Sci-Fi", "Thriller"],
  pills: ["2025", "1H 37M", "IMDb 7.0", "R"],
  overview:
    "A weekend getaway at a secluded lakeside house turns dark and dangerous when a young woman discovers that her relationship with her boyfriend is not what it seems.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/11-eMPV_Zargkz0M2C7WBCqA8QIBIonlf/view?usp=sharing",

  accent: "224, 112, 154",
  theme: {
    buttonColor: "#d8608c",
    buttonGlow: "rgba(232, 116, 160, 0.52)",
    lineColor: "#6aaa5e",
    backHover: "#d8608c",
    castHover: "#6aaa5e",
    cardHover: "#6aaa5e",
    playHover: "#e888aa",
    cautionColor: "#f0a0bc",
    textColor: "#f6ecf0",
    castRoleColor: "#b49aa4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 18, 10, 0.94) 0%, rgba(10, 18, 10, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(224, 112, 154, 0.22) 0%, transparent 55%), linear-gradient(160deg, #1e3a22 0%, #060c07 100%)",
    castBackground: "linear-gradient(180deg, #060c07 0%, #12241a 100%)",
    reviewsBackground: "linear-gradient(180deg, #12241a 0%, #26402a 60%, #5a2a3e 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918328/Companion_2025_2_ijzgrn.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794760051/Companion_2025_7_0___Sci-Fi_Thriller_kevbsq.jpg",


trailers: [
  {
    id: "Qr_kX0D3DNA",
    alt: "Official Trailer - Warner Bros.",
    thumb: "https://img.youtube.com/vi/Qr_kX0D3DNA/hqdefault.jpg"
  },
  {
    id: "c-TsHBNqeO4",
    alt: "Official Trailer - Warner Bros. India",
    thumb: "https://img.youtube.com/vi/c-TsHBNqeO4/hqdefault.jpg"
  }
],
  cast: [
    { name: "Sophie Thatcher", role: "Iris",     img: sophiethatcher },
    { name: "Jack Quaid",      role: "Josh",     img: jackquaid },
    { name: "Lukas Gage",      role: "Eli",      img: lukasgage },
    { name: "Harvey Guillén",  role: "Patrick",  img: harveyguillen },
    { name: "Megan Suri",      role: "Kat",      img: megansuri },
    { name: "Rupert Friend",   role: "Sergey",   img: rupertfriend }
  ]
},

dontlookup: {
  title: "Don't Look Up",
  director: "Adam McKay",
  genres: ["Comedy", "Drama", "Sci-Fi"],
  pills: ["2021", "2H 18M", "IMDb 7.2", "R"],
  overview:
    "Two low-level astronomers must go on a giant media tour to warn mankind of an approaching comet that will destroy planet Earth, while the world is far more interested in celebrity gossip and politics.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1NyLiVqPmBflIqgoqtHl0f3nnmQCnsqBW/view?usp=sharing",

  accent: "56, 110, 232",
  theme: {
    buttonColor: "#d8302c",
    buttonGlow: "rgba(232, 52, 44, 0.55)",
    lineColor: "#4a8ae8",
    backHover: "#d8302c",
    castHover: "#4a8ae8",
    cardHover: "#4a8ae8",
    playHover: "#f0802a",
    cautionColor: "#f0906a",
    textColor: "#eaeef8",
    castRoleColor: "#98a2c4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 8, 24, 0.94) 0%, rgba(6, 8, 24, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 128, 42, 0.22) 0%, transparent 55%), linear-gradient(160deg, #18286a 0%, #05061a 100%)",
    castBackground: "linear-gradient(180deg, #05061a 0%, #0e1650 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e1650 0%, #28205e 60%, #6a2420 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795022385/Neon_Mystery_Ensemble_Pointing_Skyward_mqqocs.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795022408/Don_t_Look_Up_movie_poster_Leonardo_Dicaprio_Jennifer_Lawrence_Ad_l6kpjo.jpg",


trailers: [
  {
    id: "XOf46XeU7jo",
    alt: "Official Trailer - Netflix India",
    thumb: "https://img.youtube.com/vi/XOf46XeU7jo/hqdefault.jpg"
  },
  {
  id: "4as9mTyCrAg",
  alt: "Official Trailer 2",
  thumb: "https://img.youtube.com/vi/4as9mTyCrAg/hqdefault.jpg"
}
],
  cast: [
    { name: "Leonardo DiCaprio",  role: "Dr. Randall Mindy",     img: leonardodicaprio },
    { name: "Jennifer Lawrence",  role: "Kate Dibiasky",         img: jenniferlawrence },
    { name: "Meryl Streep",       role: "President Orlean",      img: merylstreep },
    { name: "Cate Blanchett",     role: "Brie Evantee",          img: cateblanchett },
    { name: "Rob Morgan",         role: "Dr. Teddy Oglethorpe",  img: robmorgan },
    { name: "Jonah Hill",         role: "Jason Orlean",          img: jonahhill },
    { name: "Mark Rylance",       role: "Peter Isherwell",       img: markrylance },
    { name: "Tyler Perry",        role: "Jack Bremmer",          img: tylerperry },
    { name: "Timothée Chalamet",  role: "Yule",                  img: timotheechalamet },
    { name: "Ron Perlman",        role: "Col. Ben Drask",        img: ronperlman },
    { name: "Ariana Grande",      role: "Riley Bina",            img: arianagrande },
    { name: "Scott Mescudi",      role: "DJ Chello",             img: scottmescudi },
    { name: "Himesh Patel",       role: "Phillip",               img: himeshpatel },
    { name: "Melanie Lynskey",    role: "June Mindy",            img: melanielynskey }
  ]
},
salt: {
  title: "Salt",
  director: "Phillip Noyce",
  genres: ["Action", "Mystery", "Thriller"],
  pills: ["2010", "1H 40M", "IMDb 6.4", "PG-13"],
  overview:
    "A CIA officer is accused of being a Russian sleeper agent. Forced to go on the run to clear her name, she must evade capture using all her skills, while those closest to her question where her loyalty truly lies.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1XryVnfzAmijQhsOdUd-3QvitDQ-MPGHb/view?usp=sharing",

  accent: "216, 148, 48",
  theme: {
    buttonColor: "#c8861e",
    buttonGlow: "rgba(224, 156, 52, 0.55)",
    lineColor: "#e8c070",
    backHover: "#c8861e",
    castHover: "#e8c070",
    cardHover: "#e8c070",
    playHover: "#e8a838",
    cautionColor: "#f0cc88",
    textColor: "#f2eadc",
    castRoleColor: "#ac9a7c",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(12, 8, 4, 0.94) 0%, rgba(12, 8, 4, 0.4) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 192, 112, 0.22) 0%, transparent 55%), linear-gradient(160deg, #3a2814 0%, #080503 100%)",
    castBackground: "linear-gradient(180deg, #080503 0%, #241a0e 100%)",
    reviewsBackground: "linear-gradient(180deg, #241a0e 0%, #3a2814 60%, #5a3a1a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918350/%D0%A1%D0%BE%D0%BB%D1%82_Salt_2010_12_uypble.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918331/Salt_2010_u0wscb.jpg",


trailers: [
  {
    id: "QZ40WlshNwU",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/QZ40WlshNwU/hqdefault.jpg"
  },
  {
    id: "LbkQTB-OJsk",
    alt: "New Official Trailer",
    thumb: "https://img.youtube.com/vi/LbkQTB-OJsk/hqdefault.jpg"
  }
],

  cast: [
    { name: "Angelina Jolie",     role: "Evelyn Salt",    img: angelinajolie },
    { name: "Liev Schreiber",     role: "Ted Winter",     img: lievschreiber },
    { name: "Chiwetel Ejiofor",   role: "Peabody",        img: chiwetelejiofor },
    { name: "Daniel Olbrychski",  role: "Orlov",          img: danielolbrychski },
    { name: "August Diehl",       role: "Mike Krause",    img: augustdiehl }
  ]
},

madmaxfuryroad: {
  title: "Mad Max: Fury Road",
  director: "George Miller",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2015", "2H 0M", "IMDb 8.1", "R"],
  overview:
    "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search of her homeland with the aid of a group of female prisoners, a psychotic worshiper and a drifter named Max.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1Wf8rHgYZ0lSuVzfyEdt7F13D0U4ag3sh/view?usp=sharing",

  accent: "240, 176, 32",
  theme: {
    buttonColor: "#f0b020",
    buttonGlow: "rgba(248, 188, 36, 0.58)",
    lineColor: "#1a98a8",
    backHover: "#f0b020",
    castHover: "#1a98a8",
    cardHover: "#1a98a8",
    playHover: "#e86a18",
    cautionColor: "#f8cc58",
    textColor: "#f4ecdc",
    castRoleColor: "#b0a078",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(12, 6, 2, 0.95) 0%, rgba(12, 6, 2, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 106, 24, 0.26) 0%, transparent 55%), linear-gradient(160deg, #3e2410 0%, #0a0503 100%)",
    castBackground: "linear-gradient(180deg, #0a0503 0%, #2a180c 100%)",
    reviewsBackground: "linear-gradient(180deg, #2a180c 0%, #3e2410 60%, #1a4a52 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918344/wp1811152-mad-max-fury-road-wallpapers_cdo2pp.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918348/522206519313488163_kdfflo.jpg",

trailers: [
  {
    id: "YWNWi-ZWL3c",
    alt: "Official Theatrical Teaser",
    thumb: "https://img.youtube.com/vi/YWNWi-ZWL3c/hqdefault.jpg"
  },
  {
    id: "hEJnMQG9ev8",
    alt: "Official Main Trailer",
    thumb: "https://img.youtube.com/vi/hEJnMQG9ev8/hqdefault.jpg"
  },
  {
    id: "f0hdxFD5Nhg",
    alt: "Max Saves Furiosa - Movie Clip",
    thumb: "https://img.youtube.com/vi/f0hdxFD5Nhg/hqdefault.jpg"
  }
],
  cast: [
    { name: "Tom Hardy",                role: "Max Rockatansky",        img: tomhardy },
    { name: "Charlize Theron",          role: "Imperator Furiosa",      img: charlizetheron },
    { name: "Nicholas Hoult",           role: "Nux",                    img: nicholashoult },
    { name: "Hugh Keays-Byrne",         role: "Immortan Joe",           img: hughkeaysbyrne },
    { name: "Rosie Huntington-Whiteley", role: "The Splendid Angharad", img: rosiehuntingtonwhiteley },
    { name: "Zoë Kravitz",              role: "Toast the Knowing",      img: zoekravitz },
    { name: "Riley Keough",             role: "Capable",                img: rileykeough },
    { name: "Abbey Lee",                role: "The Dag",                img: abbeylee },
    { name: "Courtney Eaton",           role: "Cheedo the Fragile",     img: courtneyeaton }
  ]
},

shutterisland: {
  title: "Shutter Island",
  director: "Martin Scorsese",
  genres: ["Mystery", "Thriller"],
  pills: ["2010", "2H 18M", "IMDb 8.2", "R"],
  overview:
    "In 1954, a U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane, while his own grip on reality begins to slip on the isolated island.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1sRRiP-_PJq2D12E_g6XIPC-VBirX5kb1/view?usp=sharing",

  accent: "200, 40, 58",
  theme: {
    buttonColor: "#c4283a",
    buttonGlow: "rgba(216, 44, 62, 0.55)",
    lineColor: "#2e86a6",
    backHover: "#c4283a",
    castHover: "#2e86a6",
    cardHover: "#2e86a6",
    playHover: "#e0384c",
    cautionColor: "#6cb4d0",
    textColor: "#ece8e6",
    castRoleColor: "#9a9298",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 2, 4, 0.96) 0%, rgba(2, 2, 4, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(46, 134, 166, 0.2) 0%, transparent 55%), linear-gradient(160deg, #1c2a32 0%, #030304 100%)",
    castBackground: "linear-gradient(180deg, #030304 0%, #121a20 100%)",
    reviewsBackground: "linear-gradient(180deg, #121a20 0%, #1e2e38 60%, #4a1a22 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918324/wp2073470-shutter-island-wallpapers_h5kaoy.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918319/442760207126570248_bsoskj.jpg",


trailers: [
  {
    id: "rf8XLSYN42g",
    alt: "Official Trailer - Paramount",
    thumb: "https://img.youtube.com/vi/rf8XLSYN42g/hqdefault.jpg"
  },
  {
    id: "v8yrZSkKxTA",
    alt: "Trailer - Rotten Tomatoes Classic Trailers",
    thumb: "https://img.youtube.com/vi/v8yrZSkKxTA/hqdefault.jpg"
  },
  {
    id: "HWe802TQAG0",
    alt: "I Buried You - Movie Clip",
    thumb: "https://img.youtube.com/vi/HWe802TQAG0/hqdefault.jpg"
  }
],

  cast: [
    { name: "Leonardo DiCaprio",  role: "Teddy Daniels",        img: leonardodicaprio },
    { name: "Mark Ruffalo",       role: "Chuck Aule",           img: markruffalo },
    { name: "Ben Kingsley",       role: "Dr. Cawley",           img: benkingsley },
    { name: "Max von Sydow",      role: "Dr. Naehring",         img: maxvonsydow },
    { name: "Michelle Williams",  role: "Dolores Chanal",       img: michellewilliams },
    { name: "Emily Mortimer",     role: "Rachel Solando",       img: emilymortimer },
    { name: "Patricia Clarkson",  role: "Rachel Solando",       img: patriciaclarkson },
    { name: "Jackie Earle Haley", role: "George Noyce",         img: jackieearlehaley },
    { name: "Ted Levine",         role: "Warden",               img: tedlevine },
    { name: "John Carroll Lynch", role: "Deputy Warden McPherson", img: johncarrolllynch },
    { name: "Elias Koteas",       role: "Andrew Laeddis",       img: eliaskoteas }
  ]
},

sinners: {
  title: "Sinners",
  director: "Ryan Coogler",
  genres: ["Action", "Drama", "Horror", "Music"],
  pills: ["2025", "2H 17M", "IMDb 7.5", "R"],
  overview:
    "Trying to leave their troubled lives behind, twin brothers return to their hometown in the 1930s Mississippi Delta to start again, only to discover that an even greater evil is waiting to welcome them back.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/17gwiAn_UCf2doAGDcv1-vxdRgPjCpyny/view?usp=sharing",

  accent: "240, 106, 26",
  theme: {
    buttonColor: "#e8601a",
    buttonGlow: "rgba(250, 112, 30, 0.58)",
    lineColor: "#3a8ab4",
    backHover: "#e8601a",
    castHover: "#3a8ab4",
    cardHover: "#3a8ab4",
    playHover: "#ff7a28",
    cautionColor: "#f6a060",
    textColor: "#f2e8e0",
    castRoleColor: "#a69288",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 4, 10, 0.95) 0%, rgba(4, 4, 10, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 106, 26, 0.26) 0%, transparent 55%), linear-gradient(160deg, #122a50 0%, #04060e 100%)",
    castBackground: "linear-gradient(180deg, #04060e 0%, #0c1a34 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c1a34 0%, #2a1c30 60%, #6a2410 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918311/sinners-michael-b-3840x2160-21996_kndjr4.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918254/SINNERS_khhjcy.jpg",


trailers: [
  {
    id: "zRhfv5ARuY8",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/zRhfv5ARuY8/hqdefault.jpg"
  },
  {
    id: "7joulECTx_U",
    alt: "Official Trailer 2",
    thumb: "https://img.youtube.com/vi/7joulECTx_U/hqdefault.jpg"
  },
  {
    id: "LlGHtTUX-zY",
    alt: "Let Me In - Movie Clip",
    thumb: "https://img.youtube.com/vi/LlGHtTUX-zY/hqdefault.jpg"
  }
],
  cast: [
    { name: "Michael B. Jordan", role: "Smoke / Stack",    img: michaelbjordan },
    { name: "Hailee Steinfeld",  role: "Mary",             img: haileesteinfeld },
    { name: "Miles Caton",       role: "Sammie",           img: milescaton },
    { name: "Jack O'Connell",    role: "Remmick",          img: jackoconnell },
    { name: "Wunmi Mosaku",      role: "Annie",            img: wunmimosaku },
    { name: "Jayme Lawson",      role: "Pearline",         img: jaymelawson },
    { name: "Delroy Lindo",      role: "Delta Slim",       img: delroylindo },
    { name: "Omar Miller",       role: "Cornbread",        img: omarmiller }
  ]
},

zodiac: {
  title: "Zodiac",
  director: "David Fincher",
  genres: ["Crime", "Drama", "Mystery", "Thriller"],
  pills: ["2007", "2H 37M", "IMDb 7.7", "R"],
  overview:
    "In the late 1960s and 1970s, a San Francisco cartoonist becomes an amateur detective, obsessed with tracking down the Zodiac Killer, while a reporter and a police inspector pursue the case through years of dead ends.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1MRMCKaFT3HJxmj9gST2EGcyGsFsLrj-4/view?usp=sharing",

  accent: "46, 130, 136",
  theme: {
    buttonColor: "#b82a24",
    buttonGlow: "rgba(212, 44, 36, 0.52)",
    lineColor: "#3a9aa0",
    backHover: "#b82a24",
    castHover: "#3a9aa0",
    cardHover: "#3a9aa0",
    playHover: "#d83a30",
    cautionColor: "#76bcc0",
    textColor: "#e6eeee",
    castRoleColor: "#8aa0a2",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 6, 8, 0.96) 0%, rgba(2, 6, 8, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(58, 154, 160, 0.2) 0%, transparent 55%), linear-gradient(160deg, #14363a 0%, #030708 100%)",
    castBackground: "linear-gradient(180deg, #030708 0%, #0c1e22 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c1e22 0%, #163a40 60%, #4a1a1a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918282/698456_soyktn.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918264/Zodiac_qxdpct.jpg",

  trailers: [
    { id: "", alt: "Official Trailer", thumb: "" },
    { id: "", alt: "Trailer Clip 2",   thumb: "" },
    { id: "", alt: "Trailer Clip 3",   thumb: "" }
  ],

  cast: [
    { name: "Jake Gyllenhaal",    role: "Robert Graysmith",   img: jakegyllenhaal },
    { name: "Mark Ruffalo",       role: "Dave Toschi",        img: markruffalo },
    { name: "Robert Downey Jr.",  role: "Paul Avery",         img: robertdowneyjr },
    { name: "Anthony Edwards",    role: "Bill Armstrong",     img: anthonyedwards },
    { name: "Brian Cox",          role: "Melvin Belli",       img: briancox },
    { name: "Chloë Sevigny",      role: "Melanie",            img: chloesevigny },
    { name: "John Carroll Lynch", role: "Arthur Leigh Allen", img: johncarrolllynch },
    { name: "Elias Koteas",       role: "Sgt. Jack Mulanax",  img: eliaskoteas }
  ]
},

underparis: {
  title: "Under Paris",
  director: "Xavier Gens",
  genres: ["Action", "Horror", "Thriller"],
  pills: ["2024", "1H 44M", "IMDb 5.1", "TV-MA"],
  overview:
    "To save Paris from a bloodbath during a triathlon event, a grieving scientist is forced to face her tragic past when a giant shark appears in the Seine.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1CxKA1giqng6gPsMX9NRhHO6hxnkmnTaR/view?usp=sharing",

  accent: "30, 130, 146",
  theme: {
    buttonColor: "#1e8a98",
    buttonGlow: "rgba(40, 160, 176, 0.52)",
    lineColor: "#a8d0d4",
    backHover: "#1e8a98",
    castHover: "#a8d0d4",
    cardHover: "#a8d0d4",
    playHover: "#e8502a",
    cautionColor: "#c4e0e2",
    textColor: "#e8f0f0",
    castRoleColor: "#88a2a6",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 8, 10, 0.95) 0%, rgba(2, 8, 10, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 80, 42, 0.18) 0%, transparent 55%), linear-gradient(160deg, #123a42 0%, #03080a 100%)",
    castBackground: "linear-gradient(180deg, #03080a 0%, #0c2228 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2228 0%, #16404a 60%, #4a2418 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918265/1372131_fdoqij.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918259/Under_Paris_2024_ph98p3.jpg",

  trailers: [
    { id: "", alt: "Official Trailer", thumb: "" },
    { id: "", alt: "Trailer Clip 2",   thumb: "" },
    { id: "", alt: "Trailer Clip 3",   thumb: "" }
  ],

  cast: [
    { name: "Bérénice Bejo",  role: "Sophia Assalas", img: berenicebejo },
    { name: "Nassim Lyes",    role: "Adil",           img: nassimlyes },
    { name: "Léa Léviant",    role: "Mika",           img: lealeviant },
    { name: "Anne Marivin",   role: "Anne",           img: annemarivin }
  ]
},
theboyandtheheron: {
  title: "The Boy and the Heron",
  director: "Hayao Miyazaki",
  genres: ["Animation", "Adventure", "Fantasy", "Anime"],
  pills: ["2023", "2H 4M", "IMDb 7.5", "PG-13"],
  overview:
    "A young boy named Mahito, unhappy in his new town after his mother's death, is led by a talking grey heron into a mysterious tower, where he enters a magical world shared by the living and the dead.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1ee9Qkc2mZAl1uSOt9DD4HWhKXuXXRLP2/view?usp=sharing",

  accent: "58, 152, 170",
  theme: {
    buttonColor: "#2e9aa8",
    buttonGlow: "rgba(58, 164, 180, 0.5)",
    lineColor: "#d4c07a",
    backHover: "#2e9aa8",
    castHover: "#d4c07a",
    cardHover: "#d4c07a",
    playHover: "#46b4c2",
    cautionColor: "#e4d49a",
    textColor: "#eef0e6",
    castRoleColor: "#98a898",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 18, 18, 0.95) 0%, rgba(8, 18, 18, 0.42) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(212, 192, 122, 0.2) 0%, transparent 55%), linear-gradient(160deg, #1e4044 0%, #0a1414 100%)",
    castBackground: "linear-gradient(180deg, #0a1414 0%, #142a2a 100%)",
    reviewsBackground: "linear-gradient(180deg, #142a2a 0%, #1e4040 60%, #4a5430 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794923830/the-boy-and-the-heron-dd_npoi32.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924199/Hayao_Miyazaki_2023_ba23ul.jpg",

trailers: [
  {
    id: "t5khm-VjEu4",
    alt: "Official English Trailer",
    thumb: "https://img.youtube.com/vi/t5khm-VjEu4/hqdefault.jpg"
  }
],
  cast: [
    { name: "Luca Padovan",     role: "Mahito Maki (voice)",   img: lucapadovan },
    { name: "Robert Pattinson", role: "Grey Heron (voice)",    img: robertpattinson },
    { name: "Christian Bale",   role: "Shoichi Maki (voice)",  img: christianbale },
    { name: "Gemma Chan",       role: "Natsuko (voice)",       img: gemmachan },
    { name: "Florence Pugh",    role: "Himi (voice)",          img: florencepugh },
    { name: "Willem Dafoe",     role: "Parakeet Chief (voice)", img: willemdafoe },
    { name: "Dave Bautista",    role: "Pelican (voice)",       img: davebautista },
    { name: "Mark Hamill",      role: "Grand Uncle (voice)",   img: markhamill },
    { name: "Karen Fukuhara",   role: "Kiriko (voice)",        img: karenfukuhara }
  ]
},

princessmononoke: {
  title: "Princess Mononoke",
  director: "Hayao Miyazaki",
  genres: ["Animation", "Adventure", "Fantasy", "Anime"],
  pills: ["1997", "2H 14M", "IMDb 8.3", "PG-13"],
  overview:
    "On a journey to find the cure for a Tatarigami's curse, Ashitaka finds himself in the middle of a war between the forest gods and Tatara, a mining colony. In this quest he also meets San, the Mononoke Hime.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/17w3AFQIasKCQzF0DhuLOopWYmePuE32e/view?usp=sharing",

  accent: "76, 150, 120",
  theme: {
    buttonColor: "#b8322a",
    buttonGlow: "rgba(204, 56, 44, 0.52)",
    lineColor: "#7ab4a0",
    backHover: "#b8322a",
    castHover: "#7ab4a0",
    cardHover: "#7ab4a0",
    playHover: "#d8483a",
    cautionColor: "#a4d0c0",
    textColor: "#e8f0ec",
    castRoleColor: "#8ca69a",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 8, 8, 0.96) 0%, rgba(2, 8, 8, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(184, 50, 42, 0.2) 0%, transparent 55%), linear-gradient(160deg, #163a34 0%, #030a08 100%)",
    castBackground: "linear-gradient(180deg, #030a08 0%, #0e2420 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e2420 0%, #1a4038 60%, #4a1c1a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924343/wp8056990-mononoke-princess-wallpapers_pklzhg.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924255/436849232630039720_xxxwce.jpg",

trailers: [
  {
    id: "vf6c6n35wr4",
    alt: "Official English Trailer",
    thumb: "https://img.youtube.com/vi/vf6c6n35wr4/hqdefault.jpg"
  }
],

  cast: [
    { name: "Billy Crudup",        role: "Ashitaka (voice)",    img: billycrudup },
    { name: "Claire Danes",        role: "San (voice)",         img: clairedanes },
    { name: "Minnie Driver",       role: "Lady Eboshi (voice)", img: minniedriver },
    { name: "Gillian Anderson",    role: "Moro (voice)",        img: gilliananderson },
    { name: "Billy Bob Thornton",  role: "Jigo (voice)",        img: billybobthornton },
    { name: "Jada Pinkett Smith",  role: "Toki (voice)",        img: jadapinkettsmith },
    { name: "Keith David",         role: "Okkoto (voice)",      img: keithdavid }
  ]
},

childrenofthesea: {
  title: "Children of the Sea",
  director: "Ayumu Watanabe",
  genres: ["Animation", "Adventure", "Drama", "Fantasy", "Anime"],
  pills: ["2019", "1H 51M", "IMDb 7.6", "PG"],
  overview:
    "Ruka, a young girl whose life is about to change, meets two mysterious boys raised in the sea, and together they are drawn into a cosmic mystery that connects the ocean, the stars and the origin of life.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/12eJV6H0S8NGSNxavqAHm1uY8ItXWJ9bb/view?usp=sharing",

  accent: "38, 150, 220",
  theme: {
    buttonColor: "#1e8ee0",
    buttonGlow: "rgba(40, 156, 232, 0.55)",
    lineColor: "#7ad0f0",
    backHover: "#1e8ee0",
    castHover: "#7ad0f0",
    cardHover: "#7ad0f0",
    playHover: "#40a8f0",
    cautionColor: "#a4e0f8",
    textColor: "#eaf4fa",
    castRoleColor: "#88a8c0",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 10, 24, 0.94) 0%, rgba(2, 10, 24, 0.4) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(122, 208, 240, 0.2) 0%, transparent 55%), linear-gradient(160deg, #0e3868 0%, #030a18 100%)",
    castBackground: "linear-gradient(180deg, #030a18 0%, #0a2040 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a2040 0%, #104a80 60%, #0c6a8a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924369/840062136723455374_s3minf.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924296/1126955506745111036_wdoshu.jpg",


trailers: [
  {
    id: "SOhRCIv-VOE",
    alt: "Official US Trailer - GKIDS",
    thumb: "https://img.youtube.com/vi/SOhRCIv-VOE/hqdefault.jpg"
  }
],
  cast: [
    { name: "Mana Ashida",     role: "Ruka Azumi (voice)", img: manaashida },
    { name: "Hiiro Ishibashi", role: "Umi (voice)",        img: hiiroishibashi },
    { name: "Seishu Uragami",  role: "Sora (voice)",       img: seishuuragami },
    { name: "Goro Inagaki",    role: "Masaaki (voice)",    img: goroinagaki },
    { name: "Yu Aoi",          role: "Kanako (voice)",     img: yuaoi }
  ]
},

weatheringwithyou: {
  title: "Weathering with You",
  director: "Makoto Shinkai",
  genres: ["Animation", "Drama", "Fantasy", "Romance", "Anime"],
  pills: ["2019", "1H 52M", "IMDb 7.5", "PG-13"],
  overview:
    "A high-school boy who has run away to Tokyo befriends a girl who appears to be able to manipulate the weather, and together they discover how far they will go to keep the sun shining.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1VrvDZfmFmv-NzKKMaUMhWLNze3N-A1w7/view?usp=sharing",

  accent: "60, 150, 240",
  theme: {
    buttonColor: "#2f8cf0",
    buttonGlow: "rgba(56, 152, 250, 0.55)",
    lineColor: "#f0a8c8",
    backHover: "#2f8cf0",
    castHover: "#f0a8c8",
    cardHover: "#f0a8c8",
    playHover: "#4aa0ff",
    cautionColor: "#f8c4a8",
    textColor: "#eef2fa",
    castRoleColor: "#9aa8c4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 10, 30, 0.94) 0%, rgba(4, 10, 30, 0.4) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 168, 200, 0.22) 0%, transparent 55%), linear-gradient(160deg, #123a7a 0%, #040a1c 100%)",
    castBackground: "linear-gradient(180deg, #040a1c 0%, #0c2050 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2050 0%, #1a3a80 55%, #5a2a6a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924366/Weathering-With-You-Background-Images_wt8j6i.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924372/Weathering_with_you_poster_1_quohmp.jpg",


trailers: [
  {
    id: "9N1gmaD499k",
    alt: "Official Subtitled Teaser",
    thumb: "https://img.youtube.com/vi/9N1gmaD499k/hqdefault.jpg"
  },
  {
    id: "Q6iK6DjV_iE",
    alt: "Official Subtitled Trailer - GKIDS",
    thumb: "https://img.youtube.com/vi/Q6iK6DjV_iE/hqdefault.jpg"
  }
],
  cast: [
    { name: "Kotaro Daigo",   role: "Hodaka Morishima (voice)", img: kotarodaigo },
    { name: "Nana Mori",      role: "Hina Amano (voice)",       img: nanamori },
    { name: "Shun Oguri",     role: "Keisuke Suga (voice)",     img: shunoguri },
    { name: "Sakura Kiryu",   role: "Nagi Amano (voice)",       img: sakurakiryu },
    { name: "Tsubasa Honda",  role: "Natsumi (voice)",          img: tsubasahonda },
    { name: "Chieko Baisho",  role: "Tome (voice)",             img: chiekobaisho },
    { name: "Sei Hiraizumi",  role: "Yasui (voice)",            img: seihiraizumi }
  ]
},
thegardenofwords: {
  title: "The Garden of Words",
  director: "Makoto Shinkai",
  genres: ["Animation", "Drama", "Romance", "Anime"],
  pills: ["2013", "46M", "IMDb 7.5", "PG"],
  overview:
    "Takao, a 15-year-old aspiring shoemaker, skips school on rainy mornings to sketch designs in a Tokyo garden, where he meets Yukari, a mysterious older woman. As the rainy season passes, their unlikely bond grows deeper.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/17_ta795u0KhXaaWoNMd42U4d1VEISbnT/view?usp=sharing",

  accent: "72, 170, 90",
  theme: {
    buttonColor: "#2e9e56",
    buttonGlow: "rgba(56, 180, 100, 0.52)",
    lineColor: "#b878d8",
    backHover: "#2e9e56",
    castHover: "#b878d8",
    cardHover: "#b878d8",
    playHover: "#46b872",
    cautionColor: "#d4a8e8",
    textColor: "#eaf4ec",
    castRoleColor: "#8eaa96",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 10, 6, 0.95) 0%, rgba(2, 10, 6, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(184, 120, 216, 0.2) 0%, transparent 55%), linear-gradient(160deg, #123c24 0%, #030a06 100%)",
    castBackground: "linear-gradient(180deg, #030a06 0%, #0c2616 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2616 0%, #164a2c 60%, #3c1e50 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794927535/1006710_1_glcok1.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794924345/The_Garden_Of_Words_1_wcpe7q.jpg",


trailers: [
  {
    id: "udDIkl6z8X0",
    alt: "Official Trailer - CoMix Wave Films",
    thumb: "https://img.youtube.com/vi/udDIkl6z8X0/hqdefault.jpg"
  }
],

  cast: [
    { name: "Miyu Irino",     role: "Takao Akizuki (voice)",  img: miyuirino },
    { name: "Kana Hanazawa",  role: "Yukari Yukino (voice)",  img: kanahanazawa },
    { name: "Fumi Hirano",    role: "Takao's Mother (voice)", img: fumihirano }
  ]
},

awhiskeraway: {
  title: "A Whisker Away",
  director: "Junichi Sato, Tomotaka Shibayama",
  genres: ["Animation", "Drama", "Fantasy", "Romance", "Anime"],
  pills: ["2020", "1H 44M", "IMDb 7.0", "PG"],
  overview:
    "A peculiar girl, who is in love with a boy in her class, gets a magic mask that lets her turn into a cat. As a cat, she can stay close to him, but the longer she wears the mask, the harder it becomes to return to being human.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1cvOdik3Y38rPP2HX3sfD2fxw-WtoK_LA/view?usp=sharing",

  accent: "240, 140, 120",
  theme: {
    buttonColor: "#e07c68",
    buttonGlow: "rgba(240, 140, 120, 0.52)",
    lineColor: "#9ab0e0",
    backHover: "#e07c68",
    castHover: "#9ab0e0",
    cardHover: "#9ab0e0",
    playHover: "#f09480",
    cautionColor: "#f8c4a8",
    textColor: "#f6eef0",
    castRoleColor: "#a898a8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(12, 8, 22, 0.94) 0%, rgba(12, 8, 22, 0.4) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 140, 120, 0.22) 0%, transparent 55%), linear-gradient(160deg, #36305e 0%, #0a0818 100%)",
    castBackground: "linear-gradient(180deg, #0a0818 0%, #1c1838 100%)",
    reviewsBackground: "linear-gradient(180deg, #1c1838 0%, #3c2c58 55%, #6a3a40 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795083776/1088270_1_a2nnfg.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795083760/a_whisker_away_thjoqg.jpg",


trailers: [
  {
    id: "FTT6k4xFlLU",
    alt: "Official Trailer - A Whisker Away",
    thumb: "https://img.youtube.com/vi/FTT6k4xFlLU/hqdefault.jpg"
  }
],


  cast: [
    { name: "Mirai Shida",     role: "Miyo Sasaki / Muge (voice)", img: miraishida },
    { name: "Natsuki Hanae",   role: "Kento Hinode (voice)",       img: natsukihanae },
    { name: "Koichi Yamadera", role: "Mask Seller (voice)",        img: koichiyamadera }
  ]
},

jailer2: {
  title: "Jailer 2",
  director: "Nelson Dilipkumar",
  genres: ["Action", "Comedy", "Crime"],
  pills: ["2026", "2H 45M", "IMDb —", "U/A 16+"],
  overview:
    "Retired jailer Muthuvel Pandian, known as Tiger, returns as a new threat rises and his past comes back to find him. The makers have kept the story under wraps.",
  language: "Dual Audio (Tamil, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1pCWpeJfU5b1A-2DeZHOEnhV62oQdt3xZ/view?usp=sharing",

  accent: "224, 130, 40",
  theme: {
    buttonColor: "#e0822a",
    buttonGlow: "rgba(238, 142, 50, 0.55)",
    lineColor: "#d8b070",
    backHover: "#e0822a",
    castHover: "#d8b070",
    cardHover: "#d8b070",
    playHover: "#f09a40",
    cautionColor: "#ecd0a0",
    textColor: "#f6eee2",
    castRoleColor: "#a8967e",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 8, 4, 0.95) 0%, rgba(14, 8, 4, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(224, 130, 40, 0.24) 0%, transparent 55%), linear-gradient(160deg, #4a2a14 0%, #0c0704 100%)",
    castBackground: "linear-gradient(180deg, #0c0704 0%, #281608 100%)",
    reviewsBackground: "linear-gradient(180deg, #281608 0%, #4a2a12 55%, #6a2a18 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795083178/Stern_Hero_with_Rifle_h5u30l.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795082254/jailer_2_art_lnk8ys.jpg",


trailers: [
  {
    id: "aaNq2NL6D4A",
    alt: "Official Announcement Teaser",
    thumb: "https://img.youtube.com/vi/aaNq2NL6D4A/hqdefault.jpg"
  },
  {
    id: "FW_PPcr1sPE",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/FW_PPcr1sPE/hqdefault.jpg"
  },
  {
    id: "_dh5NnqbkGs",
    alt: "Rajinikanth and Hrithik Roshan - Movie Clip",
    thumb: "https://img.youtube.com/vi/_dh5NnqbkGs/hqdefault.jpg"
  }
],

  cast: [
    { name: "Rajinikanth",       role: "Muthuvel Pandian (Tiger)", img: rajinikanth },
    { name: "Mohanlal",          role: "Mathew (guest)",           img: mohanlal },
    { name: "Shiva Rajkumar",    role: "Narasimha (guest)",        img: shivarajkumar },
    { name: "Ramya Krishnan",    role: "Cast",                     img: ramyakrishnan },
    { name: "Yogi Babu",         role: "Cast",                     img: yogibabu },
    { name: "S. J. Suryah",      role: "Cast",                     img: sjsuryah },
    { name: "Vidya Balan",       role: "Cast",                     img: vidyabalan },
    { name: "Mithun Chakraborty", role: "Cast",                    img: mithunchakraborty }
  ]
},

obsession: {
  title: "Obsession",
  director: "Curry Barker",
  genres: ["Horror", "Thriller"],
  pills: ["2026", "—", "IMDb 7.8", "R"],
  rating: "18+",
  overview:
    "Bear, a socially awkward young man, uses a magical \"One Wish Willow\" to make his childhood friend Nikki fall for him. But his reality begins to unravel as Nikki's behavior turns increasingly frightening.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1tohkM5Yj9YVVRr_K95KB8arMKyP42f9k/view?usp=sharing",

  accent: "214, 60, 70",
  theme: {
    buttonColor: "#d63a48",
    buttonGlow: "rgba(228, 62, 76, 0.55)",
    lineColor: "#3a8ee0",
    backHover: "#d63a48",
    castHover: "#3a8ee0",
    cardHover: "#3a8ee0",
    playHover: "#f04c5c",
    cautionColor: "#f0a8a8",
    textColor: "#f4eaea",
    castRoleColor: "#a89090",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 6, 6, 0.95) 0%, rgba(14, 6, 6, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(58, 142, 224, 0.2) 0%, transparent 55%), linear-gradient(160deg, #3a1a18 0%, #0c0505 100%)",
    castBackground: "linear-gradient(180deg, #0c0505 0%, #241010 100%)",
    reviewsBackground: "linear-gradient(180deg, #241010 0%, #4a1c1c 60%, #1a2a4a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795082257/57863151_mfhuu6.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795082263/Obsession_poster_jipuek.jpg",


trailers: [
  {
    id: "0G5CjgPw1x4",
    alt: "Official Teaser Trailer",
    thumb: "https://img.youtube.com/vi/0G5CjgPw1x4/hqdefault.jpg"
  },
  {
    id: "ojHqFxMI6XQ",
    alt: "Official Teaser Trailer 2",
    thumb: "https://img.youtube.com/vi/ojHqFxMI6XQ/hqdefault.jpg"
  },
  {
    id: "UWVznyWUS-E",
    alt: "Nice Date - Official Movie Clip",
    thumb: "https://img.youtube.com/vi/UWVznyWUS-E/hqdefault.jpg"
  }
],

  cast: [
    { name: "Michael Johnston", role: "Bear",  img: michaeljohnston },
    { name: "Inde Navarrette",  role: "Nikki", img: indenavarrette },
    { name: "Cooper Tomlinson", role: "Ian",   img: coopertomlinson },
    { name: "Megan Lawless",    role: "Sarah", img: meganlawless }
  ]
},
whiplash: {
  title: "Whiplash",
  director: "Damien Chazelle",
  genres: ["Drama", "Music"],
  pills: ["2014", "1H 47M", "IMDb 8.5", "R"],
  overview:
    "A promising young drummer enrolls at a cut-throat music conservatory, where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
  language: "English",
  watchLink: "https://drive.google.com/file/d/1vRGhrLBtEMi7HxnVTe7oyjBbMKapcBIz/view?usp=sharing",

  accent: "216, 144, 36",
  theme: {
    buttonColor: "#d08a22",
    buttonGlow: "rgba(224, 152, 40, 0.5)",
    lineColor: "#e0a840",
    backHover: "#d08a22",
    castHover: "#e0a840",
    cardHover: "#e0a840",
    playHover: "#eaa534",
    cautionColor: "#ecc880",
    textColor: "#f4ece0",
    castRoleColor: "#a69880",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 4, 2, 0.96) 0%, rgba(6, 4, 2, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(216, 144, 36, 0.22) 0%, transparent 55%), linear-gradient(160deg, #2e2010 0%, #070503 100%)",
    castBackground: "linear-gradient(180deg, #070503 0%, #1c1409 100%)",
    reviewsBackground: "linear-gradient(180deg, #1c1409 0%, #382612 60%, #4a2c10 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795110676/41345-1920x1080-desktop-full-hd-whiplash-wallpaper-image_kvyglz.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795110675/WHIPLASH_2014_poster_design_by_Astralynart_bb0pvd.jpg",


trailers: [
  {
    id: "Df1xkYYbYrY",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/Df1xkYYbYrY/hqdefault.jpg"
  },
  {
    id: "Q7kZy3T6vRM",
    alt: "10th Anniversary Official Trailer",
    thumb: "https://img.youtube.com/vi/Q7kZy3T6vRM/hqdefault.jpg"
  },
  {
    id: "xCRgTSak8o4",
    alt: "Demolish You - Movie Clip",
    thumb: "https://img.youtube.com/vi/xCRgTSak8o4/hqdefault.jpg"
  }
],
  cast: [
    { name: "Miles Teller",    role: "Andrew Neiman",    img: milesteller },
    { name: "J.K. Simmons",    role: "Terence Fletcher", img: jksimmons },
    { name: "Melissa Benoist", role: "Nicole",           img: melissabenoist },
    { name: "Paul Reiser",     role: "Jim Neiman",       img: paulreiser },
    { name: "Austin Stowell",  role: "Ryan Connolly",    img: austinstowell }
  ]
},

fury: {
  title: "Fury",
  director: "David Ayer",
  genres: ["Action", "Drama", "War"],
  pills: ["2014", "2H 14M", "IMDb 7.6", "R"],
  overview:
    "April 1945. As the Allies make their final push in the European Theater, a battle-hardened U.S. Army sergeant commands a Sherman tank and its five-man crew on a deadly mission behind enemy lines.",
  language: "English",
  watchLink: "https://drive.google.com/file/d/1kMCnPY-637ZvrKhO73r2L24y1Gra7HP_/view?usp=sharing",

  accent: "110, 134, 156",
  theme: {
    buttonColor: "#5a7a96",
    buttonGlow: "rgba(100, 132, 160, 0.5)",
    lineColor: "#8c9a5c",
    backHover: "#5a7a96",
    castHover: "#8c9a5c",
    cardHover: "#8c9a5c",
    playHover: "#6c8fae",
    cautionColor: "#b4c08a",
    textColor: "#e8ecee",
    castRoleColor: "#8a9aa6",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 10, 14, 0.95) 0%, rgba(6, 10, 14, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(140, 154, 92, 0.2) 0%, transparent 55%), linear-gradient(160deg, #26343e 0%, #070a0d 100%)",
    castBackground: "linear-gradient(180deg, #070a0d 0%, #141c24 100%)",
    reviewsBackground: "linear-gradient(180deg, #141c24 0%, #26343e 55%, #3a4224 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795110683/Fury_2014_in_2022___Motion_picture_Soundtrack_iij4sz.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795110685/wp4040621-fury-movie-wallpapers_krfojf.jpg",


trailers: [
  {
    id: "q94n3eWOWXM",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/q94n3eWOWXM/hqdefault.jpg"
  },
  {
    id: "fIQp-ageqfE",
    alt: "Tiger Tank Battle - Movie Clip",
    thumb: "https://img.youtube.com/vi/fIQp-ageqfE/hqdefault.jpg"
  }
],

  cast: [
    { name: "Brad Pitt",       role: "Don 'Wardaddy' Collier",  img: bradpitt },
    { name: "Shia LaBeouf",    role: "Boyd 'Bible' Swan",       img: shialabeouf },
    { name: "Logan Lerman",    role: "Norman Ellison",          img: loganlerman },
    { name: "Michael Peña",    role: "Trini 'Gordo' Garcia",    img: michaelpena },
    { name: "Jon Bernthal",    role: "Grady 'Coon-Ass' Travis", img: jonbernthal },
    { name: "Jason Isaacs",    role: "Captain Waggoner",        img: jasonisaacs },
    { name: "Scott Eastwood",  role: "Sgt. Miles",              img: scotteastwood }
  ]
},
thechangeup: {
  title: "The Change-Up",
  director: "David Dobkin",
  genres: ["Comedy", "Fantasy"],
  pills: ["2011", "1H 52M", "IMDb 6.3", "R"],
  rating: "18+",
  overview:
    "Dave is a hard-working lawyer and family man, and Mitch is a freewheeling slacker. After a drunken night, the old friends wake up in each other's bodies and have to live each other's lives.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1UVDoYvFHI_wzHqBQos-azlMaai4xPQP8/view?usp=sharing",

  accent: "240, 130, 30",
  theme: {
    buttonColor: "#f07a1a",
    buttonGlow: "rgba(250, 138, 40, 0.55)",
    lineColor: "#2aaadc",
    backHover: "#f07a1a",
    castHover: "#2aaadc",
    cardHover: "#2aaadc",
    playHover: "#ff9030",
    cautionColor: "#ffc080",
    textColor: "#f2f6fa",
    castRoleColor: "#94a8bc",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 18, 34, 0.93) 0%, rgba(2, 18, 34, 0.4) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 122, 26, 0.22) 0%, transparent 55%), linear-gradient(160deg, #0e4a74 0%, #03101c 100%)",
    castBackground: "linear-gradient(180deg, #03101c 0%, #0a2a46 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a2a46 0%, #0e4468 55%, #6a3410 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795177739/wp13600093-the-change-up-wallpapers_onrwpy.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175830/787285578602464584_neyw1t.jpg",

trailers: [
  {
    id: "n2YLsOl3h8c",
    alt: "Official UK Trailer",
    thumb: "https://img.youtube.com/vi/n2YLsOl3h8c/hqdefault.jpg"
  },
  {
    id: "43Qc70ZeMFw",
    alt: "Official Movie Trailer",
    thumb: "https://img.youtube.com/vi/43Qc70ZeMFw/hqdefault.jpg"
  }
],

  cast: [
    { name: "Ryan Reynolds", role: "Mitch Planko",      img: ryanreynolds },
    { name: "Jason Bateman", role: "Dave Lockwood",     img: jasonbateman },
    { name: "Leslie Mann",   role: "Jamie Lockwood",    img: lesliemann },
    { name: "Olivia Wilde",  role: "Sabrina McArdle",   img: oliviawilde },
    { name: "Alan Arkin",    role: "Mitch Planko Sr.",  img: alanarkin }
  ]
},

readyornot: {
  title: "Ready or Not",
  director: "Matt Bettinelli-Olpin, Tyler Gillett",
  genres: ["Comedy", "Horror", "Thriller"],
  pills: ["2019", "1H 35M", "IMDb 6.7", "R"],
  overview:
    "A bride's wedding night takes a sinister turn when her eccentric new in-laws force her to take part in a terrifying tradition, and the game they play is a fight for her life.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/14eqESxqO3RoxTlbkn3TTvvku2h_dlUdr/view?usp=sharing",

  accent: "190, 130, 50",
  theme: {
    buttonColor: "#b02a24",
    buttonGlow: "rgba(200, 44, 36, 0.55)",
    lineColor: "#d0a050",
    backHover: "#b02a24",
    castHover: "#d0a050",
    cardHover: "#d0a050",
    playHover: "#d03a30",
    cautionColor: "#e8cc90",
    textColor: "#f4ece0",
    castRoleColor: "#a69478",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 4, 2, 0.96) 0%, rgba(8, 4, 2, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(176, 42, 36, 0.22) 0%, transparent 55%), linear-gradient(160deg, #3a2410 0%, #080503 100%)",
    castBackground: "linear-gradient(180deg, #080503 0%, #1e1409 100%)",
    reviewsBackground: "linear-gradient(180deg, #1e1409 0%, #3c2612 55%, #4a1612 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795177593/1329200_v7wqvf.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795177589/jack_in_the_box_Shayweasel_iusy7z.jpg",

  
trailers: [
  {
    id: "ZtYTwUxhAoI",
    alt: "Official Red Band Trailer",
    thumb: "https://img.youtube.com/vi/ZtYTwUxhAoI/hqdefault.jpg"
  },
  {
    id: "SeNX8VWoVL8",
    alt: "Official India Trailer",
    thumb: "https://img.youtube.com/vi/SeNX8VWoVL8/hqdefault.jpg"
  },
  {
    id: "aeiXE2KP9Q0",
    alt: "Official Trailer 2",
    thumb: "https://img.youtube.com/vi/aeiXE2KP9Q0/hqdefault.jpg"
  }
],

  cast: [
    { name: "Samara Weaving",   role: "Grace Le Domas",    img: samaraweaving },
    { name: "Adam Brody",       role: "Daniel Le Domas",   img: adambrody },
    { name: "Mark O'Brien",     role: "Alex Le Domas",     img: markobrien },
    { name: "Henry Czerny",     role: "Tony Le Domas",     img: henryczerny },
    { name: "Andie MacDowell",  role: "Becky Le Domas",    img: andiemacdowell },
    { name: "Elyse Levesque",   role: "Charity Le Domas",  img: elyselevesque },
    { name: "Melanie Scrofano", role: "Emilie Le Domas",   img: melaniescrofano },
    { name: "Nicky Guadagni",   role: "Aunt Helene",       img: nickyguadagni }
  ]
},

deadpoetssociety: {
  title: "Dead Poets Society",
  director: "Peter Weir",
  genres: ["Comedy", "Drama"],
  pills: ["1989", "2H 8M", "IMDb 8.1", "PG"],
  overview:
    "Maverick teacher John Keating returns in 1959 to his prestigious alma mater, a strict all-boys prep school, and inspires his students through his unconventional methods to seize the day and think for themselves.",
  language: " (English)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1pbiV_PFUjLjNRqQ8Sb4FlG-t3NYGOl4f/view?usp=sharing",

  accent: "230, 90, 30",
  theme: {
    buttonColor: "#d8421e",
    buttonGlow: "rgba(236, 80, 34, 0.55)",
    lineColor: "#f0b040",
    backHover: "#d8421e",
    castHover: "#f0b040",
    cardHover: "#f0b040",
    playHover: "#f05a30",
    cautionColor: "#f6d088",
    textColor: "#f8eee2",
    castRoleColor: "#b09a84",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(14, 4, 2, 0.95) 0%, rgba(14, 4, 2, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 176, 64, 0.2) 0%, transparent 55%), linear-gradient(160deg, #4a1a10 0%, #0e0504 100%)",
    castBackground: "linear-gradient(180deg, #0e0504 0%, #2a0f0a 100%)",
    reviewsBackground: "linear-gradient(180deg, #2a0f0a 0%, #521c10 55%, #70360e 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918214/wp3721845-dead-poets-society-wallpapers_ipwub2.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1794918210/dead_poets_society_lhv4s5.jpg",


trailers: [
  {
    id: "ye4KFyWu2do",
    alt: "Official Trailer 1",
    thumb: "https://img.youtube.com/vi/ye4KFyWu2do/hqdefault.jpg"
  },
  {
    id: "vgSOnCfY4Ys",
    alt: "Original 1989 Trailer",
    thumb: "https://img.youtube.com/vi/vgSOnCfY4Ys/hqdefault.jpg"
  },
  {
    id: "eEYIhuIK8S0",
    alt: "Dare to Strike Out and Find New Ground - Movie Clip",
    thumb: "https://img.youtube.com/vi/eEYIhuIK8S0/hqdefault.jpg"
  }
],

  cast: [
    { name: "Robin Williams",      role: "John Keating",      img: robinwilliams },
    { name: "Robert Sean Leonard", role: "Neil Perry",        img: robertseanleonard },
    { name: "Ethan Hawke",         role: "Todd Anderson",     img: ethanhawke },
    { name: "Josh Charles",        role: "Knox Overstreet",   img: joshcharles },
    { name: "Gale Hansen",         role: "Charlie Dalton",    img: galehansen },
    { name: "Dylan Kussman",       role: "Richard Cameron",   img: dylankussman },
    { name: "Norman Lloyd",        role: "Mr. Nolan",         img: normanlloyd },
    { name: "Kurtwood Smith",      role: "Mr. Perry",         img: kurtwoodsmith }
  ]
},

alitabattleangel: {
  title: "Alita: Battle Angel",
  director: "Robert Rodriguez",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2019", "2H 2M", "IMDb 7.3", "PG-13"],
  overview:
    "A deactivated cyborg's revived, but can't remember anything of her past and goes on a quest to find out who she is.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/16AyxhP4l-ypbZqrpUgWtPyvCLLRF2ch3/view?usp=sharing",

  accent: "216, 70, 50",
  theme: {
    buttonColor: "#d43a2a",
    buttonGlow: "rgba(226, 64, 46, 0.55)",
    lineColor: "#38b0d8",
    backHover: "#d43a2a",
    castHover: "#38b0d8",
    cardHover: "#38b0d8",
    playHover: "#ee4a38",
    cautionColor: "#f4b080",
    textColor: "#eef2f6",
    castRoleColor: "#8fa2b4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 4, 10, 0.95) 0%, rgba(2, 4, 10, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 120, 60, 0.22) 0%, transparent 55%), linear-gradient(160deg, #0e2a4a 0%, #03060c 100%)",
    castBackground: "linear-gradient(180deg, #03060c 0%, #0a1a30 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a1a30 0%, #123a5c 55%, #5a2a1c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175825/309995-3840x2160-desktop-4k-alita-battle-angel-wallpaper-photo_qedcqa.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175811/Alita_Battle_Angel_ovze2m.jpg",

trailers: [
  {
    id: "w7pYhpJaJW8",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/w7pYhpJaJW8/hqdefault.jpg"
  },
  {
    id: "9xzO9b8jaAw",
    alt: "Official Asia Trailer",
    thumb: "https://img.youtube.com/vi/9xzO9b8jaAw/hqdefault.jpg"
  }
],

  cast: [
    { name: "Rosa Salazar",      role: "Alita (voice / motion capture)", img: rosasalazar },
    { name: "Christoph Waltz",   role: "Dr. Dyson Ido",                  img: christophwaltz },
    { name: "Jennifer Connelly", role: "Dr. Chiren",                     img: jenniferconnelly },
    { name: "Mahershala Ali",    role: "Vector",                         img: mahershalaali },
    { name: "Ed Skrein",         role: "Zapan",                          img: edskrein },
    { name: "Jackie Earle Haley", role: "Grewishka (voice)",             img: jackieearlehaley },
    { name: "Keean Johnson",     role: "Hugo",                           img: keeanjohnson },
    { name: "Eiza González",     role: "Nyssiana",                       img: eizagonzalez }
  ]
},

moneyball: {
  title: "Moneyball",
  director: "Bennett Miller",
  genres: ["Biography", "Drama", "Sport"],
  pills: ["2011", "2H 13M", "IMDb 7.6", "PG-13"],
  overview:
    "Oakland A's general manager Billy Beane's successful attempt to assemble a baseball team on a lean budget by employing computer-generated analysis to acquire new players.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1DyugZbhCVEnRDI8Lhh7NTYpH8TqwaLg4/view?usp=sharing",

  accent: "100, 170, 60",
  theme: {
    buttonColor: "#4e9c2a",
    buttonGlow: "rgba(100, 180, 56, 0.5)",
    lineColor: "#8cc43c",
    backHover: "#4e9c2a",
    castHover: "#4a6eaa",
    cardHover: "#4a6eaa",
    playHover: "#62b838",
    cautionColor: "#bcdc84",
    textColor: "#eef4ea",
    castRoleColor: "#8fa68a",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 12, 6, 0.95) 0%, rgba(4, 12, 6, 0.45) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(74, 110, 170, 0.2) 0%, transparent 55%), linear-gradient(160deg, #163e1c 0%, #040a05 100%)",
    castBackground: "linear-gradient(180deg, #040a05 0%, #0e2412 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e2412 0%, #1a4a22 55%, #1c2c4a 100%)"
  },

  hero:"https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175828/333921-1920x1080-desktop-full-hd-moneyball-wallpaper-photo_slqi5x.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795176682/807551776977986437_qy4eav.jpg",


trailers: [
  {
    id: "D1R-LwHbld4",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/D1R-LwHbld4/hqdefault.jpg"
  },
  {
    id: "R8RXPRfhmA8",
    alt: "Sony Pictures India Official Trailer",
    thumb: "https://img.youtube.com/vi/R8RXPRfhmA8/hqdefault.jpg"
  },
  {
    id: "j9PAAqvm6mI",
    alt: "Be a Leader - Movie Clip",
    thumb: "https://img.youtube.com/vi/j9PAAqvm6mI/hqdefault.jpg"
  }
],

  cast: [
    { name: "Brad Pitt",              role: "Billy Beane",       img: bradpitt },
    { name: "Jonah Hill",             role: "Peter Brand",       img: jonahhill },
    { name: "Philip Seymour Hoffman", role: "Art Howe",          img: philipseymourhoffman },
    { name: "Robin Wright",           role: "Sharon",            img: robinwright },
    { name: "Chris Pratt",            role: "Scott Hatteberg",   img: chrispratt },
    { name: "Kerris Dorsey",          role: "Casey Beane",       img: kerrisdorsey }
  ]
},

nobody: {
  title: "Nobody",
  director: "Ilya Naishuller",
  genres: ["Action", "Crime", "Thriller"],
  pills: ["2021", "1H 32M", "IMDb 7.4", "R"],
  overview:
    "A bystander who intervenes to help a woman being harassed by a group of men becomes the target of a vengeful drug lord, and an ordinary family man's violent past comes back to life.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1QnZ2sxHhwLjKJAIELssw2RoT9vLZSWtA/view?usp=sharing",

  accent: "240, 200, 30",
  theme: {
    buttonColor: "#f0c81e",
    buttonGlow: "rgba(246, 208, 40, 0.5)",
    lineColor: "#4a78b0",
    backHover: "#f0c81e",
    castHover: "#4a78b0",
    cardHover: "#4a78b0",
    playHover: "#f8d830",
    cautionColor: "#f6e08a",
    textColor: "#f0f2f4",
    castRoleColor: "#8c98a8",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 4, 8, 0.96) 0%, rgba(2, 4, 8, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 200, 30, 0.16) 0%, transparent 55%), linear-gradient(160deg, #14243a 0%, #030508 100%)",
    castBackground: "linear-gradient(180deg, #030508 0%, #0c1626 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c1626 0%, #1a2e4a 60%, #3a3210 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175825/Brutal_Blue-Hued_Close-Up_Fight_acmvar.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175814/528328600047669714_v3wkpi.jpg",


trailers: [
  {
    id: "wZti8QKBWPo",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/wZti8QKBWPo/hqdefault.jpg"
  },
  {
    id: "yNncHPl1UXg",
    alt: "Red Band Trailer",
    thumb: "https://img.youtube.com/vi/yNncHPl1UXg/hqdefault.jpg"
  }
],

  cast: [
    { name: "Bob Odenkirk",        role: "Hutch Mansell",    img: bobodenkirk },
    { name: "Connie Nielsen",      role: "Becca Mansell",    img: connienielsen },
    { name: "Aleksei Serebryakov", role: "Yulian Kuznetsov", img: alekseiserebryakov },
    { name: "RZA",                 role: "Harry Mansell",    img: rza },
    { name: "Christopher Lloyd",   role: "David Mansell",    img: christopherlloyd },
    { name: "Michael Ironside",    role: "Eddie Williams",   img: michaelironside },
    { name: "Gage Munroe",         role: "Blake Mansell",    img: gagemunroe }
  ]
},
thegreatestshowman: {
  title: "The Greatest Showman",
  director: "Michael Gracey",
  genres: ["Biography", "Drama", "Musical"],
  pills: ["2017", "1H 45M", "IMDb 7.5", "PG"],
  overview:
    "Inspired by the imagination of P.T. Barnum, The Greatest Showman is an original musical that celebrates the birth of show business and tells of a visionary who rose from nothing to create a spectacle that became a worldwide sensation.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1HV02M82dwbuSx41yWMn6YLfXAaiW9mLG/view?usp=sharing",

  accent: "150, 110, 230",
  theme: {
    buttonColor: "#d4a838",
    buttonGlow: "rgba(224, 180, 56, 0.5)",
    lineColor: "#9a7ae8",
    backHover: "#d4a838",
    castHover: "#9a7ae8",
    cardHover: "#9a7ae8",
    playHover: "#e8bc48",
    cautionColor: "#f0d48a",
    textColor: "#f0eefa",
    castRoleColor: "#9a96b4",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 4, 16, 0.95) 0%, rgba(4, 4, 16, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(214, 70, 130, 0.2) 0%, transparent 55%), linear-gradient(160deg, #1e1a5a 0%, #05040e 100%)",
    castBackground: "linear-gradient(180deg, #05040e 0%, #12103a 100%)",
    reviewsBackground: "linear-gradient(180deg, #12103a 0%, #261c64 55%, #5a1e50 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175779/wp2335425-the-greatest-showman-wallpapers_hbbyxu.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175772/The_Greatest_Showman_c1gsjo.jpg",


trailers: [
  {
    id: "EodWwczRIe4",
    alt: "Official Trailer 1",
    thumb: "https://img.youtube.com/vi/EodWwczRIe4/hqdefault.jpg"
  },
  {
    id: "AXCTMGYUg9A",
    alt: "Official Trailer 2",
    thumb: "https://img.youtube.com/vi/AXCTMGYUg9A/hqdefault.jpg"
  },
  {
    id: "J1Ge-G_jqNs",
    alt: "Official India Trailer",
    thumb: "https://img.youtube.com/vi/J1Ge-G_jqNs/hqdefault.jpg"
  }
],
  cast: [
    { name: "Hugh Jackman",     role: "P.T. Barnum",       img: hughjackman },
    { name: "Zac Efron",        role: "Phillip Carlyle",   img: zacefron },
    { name: "Michelle Williams", role: "Charity Barnum",   img: michellewilliams },
    { name: "Rebecca Ferguson", role: "Jenny Lind",        img: rebeccaferguson },
    { name: "Zendaya",          role: "Anne Wheeler",      img: zendaya },
    { name: "Keala Settle",     role: "Lettie Lutz",       img: kealasettle },
    { name: "Yahya Abdul-Mateen II", role: "W.D. Wheeler", img: yahyaabdulmateen },
    { name: "Sam Humphrey",     role: "Tom Thumb",         img: samhumphrey }
  ]
},

nobody2: {
  title: "Nobody 2",
  director: "Timo Tjahjanto",
  genres: ["Action", "Comedy", "Crime", "Thriller"],
  pills: ["2025", "1H 29M", "IMDb —", "R"],
  overview:
    "Hutch Mansell takes his family on a vacation to a quiet amusement park town, hoping to leave his violent past behind. But when a fight over a stolen plush toy escalates, he finds himself up against a corrupt sheriff and a ruthless crime boss.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1VV_hajt-GrI-NDTB39KCOsXgsQHsmjz1/view?usp=sharing",

  accent: "30, 170, 210",
  theme: {
    buttonColor: "#f0701e",
    buttonGlow: "rgba(248, 120, 36, 0.52)",
    lineColor: "#1ab4d8",
    backHover: "#f0701e",
    castHover: "#1ab4d8",
    cardHover: "#1ab4d8",
    playHover: "#ff8430",
    cautionColor: "#ffc490",
    textColor: "#eef8fb",
    castRoleColor: "#8cacb8",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 18, 28, 0.94) 0%, rgba(2, 18, 28, 0.42) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 112, 30, 0.2) 0%, transparent 55%), linear-gradient(160deg, #0e4e68 0%, #03101a 100%)",
    castBackground: "linear-gradient(180deg, #03101a 0%, #0a2c40 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a2c40 0%, #0e506a 55%, #6a3412 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175807/Tropical_Poolside_Grenade_Toss_xzu9qj.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175817/Nobody_2_Trailer_Breakdown_Hidden_Details_wboazv.jpg",


trailers: [
  {
    id: "-5X2pt95cIo",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/-5X2pt95cIo/hqdefault.jpg"
  },
  {
    id: "UGOvEad8qd4",
    alt: "Official Get Tickets Trailer",
    thumb: "https://img.youtube.com/vi/UGOvEad8qd4/hqdefault.jpg"
  },
  {
    id: "Ey1tRl6u-p8",
    alt: "Hutch Burns It All Down - Movie Clip",
    thumb: "https://img.youtube.com/vi/Ey1tRl6u-p8/hqdefault.jpg"
  }
],

  cast: [
    { name: "Bob Odenkirk",      role: "Hutch Mansell",    img: bobodenkirk },
    { name: "Connie Nielsen",    role: "Becca Mansell",    img: connienielsen },
    { name: "Sharon Stone",      role: "Lendina",          img: sharonstone },
    { name: "John Ortiz",        role: "Wyatt Martin",     img: johnortiz },
    { name: "Colin Hanks",       role: "Sheriff Abel",     img: colinhanks },
    { name: "RZA",               role: "Harry Mansell",    img: rza },
    { name: "Christopher Lloyd", role: "David Mansell",    img: christopherlloyd },
    { name: "Colin Salmon",      role: "The Barber",       img: colinsalmon }
  ]
},
asilentvoice: {
  title: "A Silent Voice",
  director: "Naoko Yamada",
  genres: ["Animation", "Drama", "Romance", "Anime"],
  pills: ["2016", "2H 10M", "IMDb 8.1", "PG"],
  overview:
    "A young man is ostracized by his classmates after he bullies a deaf girl to the point where she moves away. Years later, he sets off on a path for redemption.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1AlDjOqSIZzlbtDz5bWRLpqBzG5-1c0S1/view?usp=sharing",

  accent: "70, 160, 210",
  theme: {
    buttonColor: "#2a9ad4",
    buttonGlow: "rgba(54, 170, 224, 0.52)",
    lineColor: "#f48aa0",
    backHover: "#2a9ad4",
    castHover: "#f48aa0",
    cardHover: "#f48aa0",
    playHover: "#42b0e8",
    cautionColor: "#f8b8c4",
    textColor: "#eef6fa",
    castRoleColor: "#8fa8b8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 16, 26, 0.94) 0%, rgba(4, 16, 26, 0.4) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(244, 138, 160, 0.2) 0%, transparent 55%), linear-gradient(160deg, #124a68 0%, #040e16 100%)",
    castBackground: "linear-gradient(180deg, #040e16 0%, #0c2c40 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2c40 0%, #14506a 55%, #4a2a3c 100%)"
  },
  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175825/a-silent-voice-3840x2160-16216_ugiq0g.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795175777/A_Silent_Voice_artr5s.jpg",


trailers: [
  {
    id: "TQK9By9qQiw",
    alt: "Official English Trailer",
    thumb: "https://img.youtube.com/vi/TQK9By9qQiw/hqdefault.jpg"
  },
  {
    id: "luP4sIz60mA",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/luP4sIz60mA/hqdefault.jpg"
  }
],

  cast: [
    { name: "Miyu Irino",         role: "Shoya Ishida (voice)",      img: miyuirino },
    { name: "Saori Hayami",       role: "Shoko Nishimiya (voice)",   img: saorihayami },
    { name: "Aoi Yuki",           role: "Naoka Ueno (voice)",        img: aoiyuki },
    { name: "Kensho Ono",         role: "Tomohiro Nagatsuka (voice)", img: kenshoono },
    { name: "Yui Ishikawa",       role: "Miki Kawai (voice)",        img: yuiishikawa },
    { name: "Megumi Han",         role: "Miyoko Sahara (voice)",     img: megumihan },
    { name: "Yuki Kaneko",        role: "Yuzuru Nishimiya (voice)",  img: yukikaneko },
    { name: "Toshiyuki Toyonaga", role: "Satoshi Mashiba (voice)",   img: toshiyukitoyonaga }
  ]
},

/* ---------- more anime (genres include "Anime") ---------- */
suzume: {
  title: "Suzume",
  director: "Makoto Shinkai",
  genres: ["", "Adventure", "Drama", "Fantasy", "Anime"],
  pills: ["2022", "2H 2M", "IMDb 7.6", "PG"],
  overview:
    "A 17-year-old girl named Suzume helps a mysterious young man close doors from the other side that are releasing disasters all over Japan.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1J3N_--8Sj01Ep2J4ruVQ_wQ_WvLgno24/view?usp=sharing",

  accent: "58, 160, 190",
  theme: {
    buttonColor: "#2a9cc0",
    buttonGlow: "rgba(56, 172, 204, 0.52)",
    lineColor: "#8ccf7a",
    backHover: "#2a9cc0",
    castHover: "#8ccf7a",
    cardHover: "#8ccf7a",
    playHover: "#40b4d8",
    cautionColor: "#f0b8c8",
    textColor: "#eef6f6",
    castRoleColor: "#8ea8a8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 16, 18, 0.94) 0%, rgba(4, 16, 18, 0.42) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 184, 200, 0.18) 0%, transparent 55%), linear-gradient(160deg, #124a58 0%, #040e12 100%)",
    castBackground: "linear-gradient(180deg, #040e12 0%, #0c2a32 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2a32 0%, #14505a 55%, #2a5a38 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795110698/suzume-no-tojimari-5k-p5_ycfya4.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1795110686/Suzume_2022_-_Makoto_Shinkai_ki9a7u.jpg",


trailers: [
  {
    id: "IfKNOUUtyCA",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/IfKNOUUtyCA/hqdefault.jpg"
  },
  {
    id: "9UuwS0mTBNM",
    alt: "Official Trailer 2",
    thumb: "https://img.youtube.com/vi/9UuwS0mTBNM/hqdefault.jpg"
  }
],

  cast: [
    { name: "Nanoka Hara",     role: "Suzume Iwato (voice)",   img: nanokahara },
    { name: "Hokuto Matsumura", role: "Souta Munakata (voice)", img: hokutomatsumura },
    { name: "Eri Fukatsu",     role: "Tamaki Iwato (voice)",   img: erifukatsu },
    { name: "Shota Sometani",  role: "Minoru Okabe (voice)",   img: shotasometani },
    { name: "Sairi Ito",       role: "Rumi Ninomiya (voice)",  img: sairiito },
    { name: "Kotone Hanase",   role: "Chika Amabe (voice)",    img: kotonehanase }
  ]
},
supergirl: {
  title: "Supergirl",
  director: "Craig Gillespie",
  genres: ["Action", "Adventure", "Sci-Fi"],
  pills: ["2026", "—", "IMDb —", "PG-13"],
  overview:
    "Kara Zor-El, a Kryptonian who grew up far from home, is dragged into a dangerous space adventure alongside an unlikely young ally, in a story of loss, survival and hope that takes her across the galaxy.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1tU9l-zVovGEE6ygUMLrxriQSyES-QhtU/view?usp=drive_link",

  accent: "226, 70, 50",
  theme: {
    buttonColor: "#d8362a",
    buttonGlow: "rgba(232, 60, 44, 0.55)",
    lineColor: "#f0b020",
    backHover: "#d8362a",
    castHover: "#f0b020",
    cardHover: "#f0b020",
    playHover: "#f04c3c",
    cautionColor: "#f8d070",
    textColor: "#f4f0ea",
    castRoleColor: "#a8a0b0",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 6, 20, 0.95) 0%, rgba(8, 6, 20, 0.42) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 176, 32, 0.22) 0%, transparent 55%), linear-gradient(160deg, #123078 0%, #05061a 100%)",
    castBackground: "linear-gradient(180deg, #05061a 0%, #0c1a4a 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c1a4a 0%, #1a3a8a 50%, #6a1c20 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797042170/kara-zor-el-5k-3840x2160-26752_dmjebc.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797042099/Supergirl_2026_vskgqy.jpg",


trailers: [
  {
    id: "YqdAEdkHrwo",
    alt: "Official Teaser Trailer",
    thumb: "https://img.youtube.com/vi/YqdAEdkHrwo/hqdefault.jpg"
  },
  {
    id: "s1-pfiVMKAs",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/s1-pfiVMKAs/hqdefault.jpg"
  }
],

  cast: [
    { name: "Milly Alcock",        role: "Kara Zor-El / Supergirl",  img: millyalcock },
    { name: "Matthias Schoenaerts", role: "Krem of the Yellow Hills", img: matthiasschoenaerts },
    { name: "Jason Momoa",         role: "Lobo",                      img: jasonmomoa },
    { name: "Eve Ridley",          role: "Ruthye Marye Knoll",        img: everidley },
    { name: "David Corenswet",     role: "Clark Kent / Superman",     img: davidcorenswet },
    { name: "David Krumholtz",     role: "Zor-El",                    img: davidkrumholtz },
    { name: "Emily Beecham",       role: "Alura",                     img: emilybeecham }
  ]
},

wolfman: {
  title: "Wolf Man",
  director: "Leigh Whannell",
  genres: ["Horror", "Thriller"],
  pills: ["2025", "1H 43M", "IMDb —", "R"],
  overview:
    "Blake takes his wife and daughter to his late father's remote farmhouse in rural Oregon. When a creature attacks them on the way, Blake is infected and slowly begins to change into something unrecognizable, as his family struggles to survive him.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1Sqk5YOh0_4yfhuuUaNH4b2S-FHhub4JS/view?usp=drive_link",

  accent: "58, 170, 150",
  theme: {
    buttonColor: "#a8202a",
    buttonGlow: "rgba(190, 36, 46, 0.55)",
    lineColor: "#3ab8a0",
    backHover: "#a8202a",
    castHover: "#3ab8a0",
    cardHover: "#3ab8a0",
    playHover: "#c82e38",
    cautionColor: "#86d8c8",
    textColor: "#e6f2ee",
    castRoleColor: "#88a49c",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(2, 10, 8, 0.96) 0%, rgba(2, 10, 8, 0.5) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(168, 32, 42, 0.22) 0%, transparent 55%), linear-gradient(160deg, #123a32 0%, #030a08 100%)",
    castBackground: "linear-gradient(180deg, #030a08 0%, #0c241f 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c241f 0%, #174a3e 55%, #4a1418 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796901606/Teal_Shadows_Behind_Fingers_hbkzlc.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796985634/The_Wolf_House_2018_Poster_ekbcof.jpg",


trailers: [
  {
    id: "ZZ2xPwXJpLM",
    alt: "Official Teaser Trailer",
    thumb: "https://img.youtube.com/vi/ZZ2xPwXJpLM/hqdefault.jpg"
  },
  {
    id: "kAw4PH2IQgo",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/kAw4PH2IQgo/hqdefault.jpg"
  }
],
  cast: [
    { name: "Christopher Abbott", role: "Blake Lovell",    img: christopherabbott },
    { name: "Julia Garner",       role: "Charlotte Lovell", img: juliagarner },
    { name: "Matilda Firth",      role: "Ginger Lovell",   img: matildafirth },
    { name: "Sam Jaeger",         role: "Grady Lovell",    img: samjaeger },
    { name: "Benedict Hardie",    role: "Derek Kiel",      img: benedicthardie }
  ]
},



mentalist: {
  type: "series",
  title: "The Mentalist",
  director: "",                              // empty = hides the "A FILM BY" line (a series has no single director)
  genres: ["Crime", "Drama", "Mystery"],
  pills: ["2008-2015", "7 Seasons", "IMDb 8.2", "TV-14"],
  overview:
    "Patrick Jane, a former celebrity psychic medium, uses his razor-sharp powers of observation to help the California Bureau of Investigation solve crimes, while hunting Red John, the serial killer who murdered his wife and daughter.",
  language: "English",


  // colours taken from the wallpaper (blue-grey wall, charcoal suit, golden hair) and the poster (red title)
  accent: "216, 20, 30",
  theme: {
    buttonColor: "#d8141e",
    buttonGlow: "rgba(216, 20, 30, 0.45)",
    lineColor: "#d9a864",
    backHover: "#d8141e",
    castHover: "#d9a864",
    cardHover: "#d9a864",
    playHover: "#d8141e",
    cautionColor: "#ff8a8a",
    textColor: "#e8eef5",
    castRoleColor: "#9fb3c8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 13, 18, 0.92) 0%, rgba(27, 36, 48, 0.35) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 12%, rgba(134, 144, 151, 0.28) 0%, transparent 55%), linear-gradient(160deg, #27313d 0%, #141a22 60%, #0a0d12 100%)",
    castBackground: "linear-gradient(180deg, #0a0d12 0%, #1b2430 100%)",
    reviewsBackground: "linear-gradient(180deg, #1b2430 0%, #2b3745 60%, #4a5868 100%)",
    reviewCards: "light"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796985629/Confident_Gaze_by_the_Grey_Wall_twbmfb.png",                 // the wide wallpaper
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796985626/948430002766530866_hy7zxb.jpg",        // the tall poster

  // 7 seasons (151 episodes). Paste the Drive link of each episode between its quotes.
  //  - an episode with "" is shown greyed-out as "coming soon" (not clickable)
  //  - a season you will NOT upload: delete its whole { name: "Season N" ... } part
  seasons: [
    { name: "Season 1", episodes: [
      "https://drive.google.com/file/d/1y4zi1BpcvVWYikdFN6CUXDhUCuqf6QE-/view?usp=drive_link",   // S1 EP 1
      "https://drive.google.com/file/d/1S9yhgckleXbUesF52HXpJ1S74RTmfUPq/view?usp=drive_link",   // S1 EP 2
      "https://drive.google.com/file/d/1IUlZSfG6BBYt69inp39WpW8MMreafpxD/view?usp=drive_link",   // S1 EP 3
      "https://drive.google.com/file/d/1kQCoFl_-5rGOO9jzIrOhTnQAWzDrImRF/view?usp=drive_link",   // S1 EP 4
      "https://drive.google.com/file/d/1iCmRUCi4EmfUHieNdbwwz2oYEVqnMnR5/view?usp=drive_link",   // S1 EP 5
      "https://drive.google.com/file/d/1D5lN1yRYJun6TmeWTMAZDGoNTSizcx1M/view?usp=drive_link",   // S1 EP 6
      "https://drive.google.com/file/d/1aAHH_DFlAN8pEJx3h9FjbmR568hG0L8a/view?usp=drive_link",   // S1 EP 7
      "https://drive.google.com/file/d/1I-mzgo9nK1KRIMwks7lodKRNb4Vwi__j/view?usp=drive_link",   // S1 EP 8
      "https://drive.google.com/file/d/1i7jFTV4OwGmN1wRPef3x6460pAXQYFtT/view?usp=drive_link",   // S1 EP 9
      "https://drive.google.com/file/d/1MEZyb1XtOBQtSuw69uQ3KB3hrv4MDSY-/view?usp=drive_link",   // S1 EP 10
      "https://drive.google.com/file/d/10EmFqEpSyfpde0Oz4ZbwPKWp1Qy9anMy/view?usp=drive_link",   // S1 EP 11
      "https://drive.google.com/file/d/1u1DMRtKsx5ieESB3CX9rbaTif_gM0SkJ/view?usp=drive_link",   // S1 EP 12
      "https://drive.google.com/file/d/1ez3YHbchoWySqSqedKpT_8x5c2ShvK4x/view?usp=drive_link",   // S1 EP 13
      "https://drive.google.com/file/d/17XbGH0lRqyai37kjlfk_PhDYX7-Pay2Q/view?usp=drive_link",   // S1 EP 14
      "https://drive.google.com/file/d/1Ya05H4AkZcdDa8nwvgfoHaZaSBnewknb/view?usp=drive_link",   // S1 EP 15
      "https://drive.google.com/file/d/1OyrVYF2rRDe-SBSKBgfPly6Nwl0ek5YY/view?usp=drive_link",   // S1 EP 16
      "https://drive.google.com/file/d/1RfW_EcYIQbB-5FCb7kIdYL-2y4_c2s1A/view?usp=drive_link",   // S1 EP 17
      "https://drive.google.com/file/d/1ihIevJgYRtMTQcvzD8q3gmDvrXGGN3bk/view?usp=drive_link",   // S1 EP 18
      "https://drive.google.com/file/d/1cou42nOibhrBmO7i7uIX7Un6s8htp8H9/view?usp=drive_link",   // S1 EP 19
      "https://drive.google.com/file/d/1_7dc0myS-q5sXg-cA_kE_ESx-Z2wKiM8/view?usp=drive_link",   // S1 EP 20
      "https://drive.google.com/file/d/1u74ZSN0hE7wDfnXwcrQi7reSrQGgahRz/view?usp=drive_link",   // S1 EP 21
      "https://drive.google.com/file/d/18jD8QEsWtGdWEm9MiYk0ZKjv4rv5Mc4D/view?usp=drive_link",   // S1 EP 22
      "https://drive.google.com/file/d/1Gq3QYCkNO9skzcFqW9kzVIA09qGkboFx/view?usp=drive_link",   // S1 EP 23
    ]},

    { name: "Season 2", episodes: [
      "https://drive.google.com/file/d/1fzq_PE5JFSnhIrV6sZQp7y4vpT85B-Dp/view?usp=drive_link",   // S2 EP 1
      "https://drive.google.com/file/d/1U1Bx2tVlYYxSaQYLjFm-KqHMA4eon9et/view?usp=drive_link",   // S2 EP 2
      "https://drive.google.com/file/d/1NxMkucM8Xw-an1ylcrmkIZgXJDfyXok-/view?usp=drive_link",   // S2 EP 3
      "https://drive.google.com/file/d/1KKgpZkiWPFNs42_lhPLiV96YPRBUae1q/view?usp=drive_link",   // S2 EP 4
      "https://drive.google.com/file/d/16zNADRHXYhJKIrlgrdka-EpQ2psiaTtR/view?usp=drive_link",   // S2 EP 5
      "https://drive.google.com/file/d/13TsGCQhZ5vwiEFE7d8EYGbMjblAVFbav/view?usp=drive_link",   // S2 EP 6
      "https://drive.google.com/file/d/19EsOS6bNDeQnsF67c3LXcRYPZMvb5oJG/view?usp=drive_link",   // S2 EP 7
      "https://drive.google.com/file/d/1f9kWcLdYXW7H9-L5ibmMv8MPCD0yufRz/view?usp=drive_link",   // S2 EP 8
      "https://drive.google.com/file/d/1Ki-RZKrjYPN8BBbqeGQzbYTP-9OVcwrM/view?usp=drive_link",   // S2 EP 9
      "https://drive.google.com/file/d/1dFP4-yR4oLYYRrbV4hvjEonDS9zSz4x8/view?usp=drive_link",   // S2 EP 10
      "https://drive.google.com/file/d/1ga5Lc4R8fqdV-Yb9QI1LDJYh4hLPGh6h/view?usp=drive_link",   // S2 EP 11
      "https://drive.google.com/file/d/1m9H7Qo4R_g08yaRh5F2xjoknMEAxO9zB/view?usp=drive_link",   // S2 EP 12
      "https://drive.google.com/file/d/1cVPLhFBh7aHC9qqNqiOTkb4EElNQCQci/view?usp=drive_link",   // S2 EP 13
      "https://drive.google.com/file/d/1d20wBxqpo6LU1ZyMnWiYO36OcxDVPJnJ/view?usp=drive_link",   // S2 EP 14
      "https://drive.google.com/file/d/1aQ-F2VdDXUtg3P4MyxXRS7f2SZflj2M8/view?usp=drive_link",   // S2 EP 15
      "https://drive.google.com/file/d/1ed-VwB1bsazDRP61Wie26Bj-EX_0YxT9/view?usp=drive_link",   // S2 EP 16
      "https://drive.google.com/file/d/1pg1N3Ehn4-TAER0JO2hq3crGOB0Wtots/view?usp=drive_link",   // S2 EP 17
      "https://drive.google.com/file/d/1r_tY2b-sHQXlTMFJsccUyV_xd0WsRzTh/view?usp=drive_link",   // S2 EP 18
      "https://drive.google.com/file/d/1pgjBl8trCcYwNQ-5Nxvxnil13J2Z7Q8P/view?usp=drive_link",   // S2 EP 19
      "https://drive.google.com/file/d/1ga5Lc4R8fqdV-Yb9QI1LDJYh4hLPGh6h/view?usp=drive_link",   // S2 EP 20
      "https://drive.google.com/file/d/1KZIY7DSf15TywxB_aQbze8DX_yWQYZfy/view?usp=drive_link",   // S2 EP 21
      "https://drive.google.com/file/d/1gw1WPHAEmoqMKAwLyO5T2oIABdt_c8jd/view?usp=drive_link",   // S2 EP 22
      "https://drive.google.com/file/d/16zNADRHXYhJKIrlgrdka-EpQ2psiaTtR/view?usp=drive_link",   // S2 EP 23
    ]},

    { name: "Season 3", episodes: [
      "https://drive.google.com/file/d/1p8rEQMntZWD1iZcJ-VhmYNYGLlW1TiR6/view?usp=drive_link",   // S3 EP 1
      "https://drive.google.com/file/d/1FLf2mHHcaPGAE3zRpPcqRZn4AbfjXG6b/view?usp=drive_link",   // S3 EP 2
      "https://drive.google.com/file/d/1lYipLxcNu6QjXrzt4CMyWi4R9mGwfNMy/view?usp=drive_link",   // S3 EP 3
      "https://drive.google.com/file/d/1f8ACEuUhUOF8vjRTISdt3-zOunQ_XCPv/view?usp=drive_link",   // S3 EP 4
      "https://drive.google.com/file/d/1gKdotMR2kpvhBoL_lqgF-t9Pe0p3jpmU/view?usp=drive_link",   // S3 EP 5
      "https://drive.google.com/file/d/14s1KD2zcP-57ZDF95z4VyL-veo8DngmP/view?usp=drive_link",   // S3 EP 6
      "https://drive.google.com/file/d/16FQjHkMzEW5dLYmRMbNdVgF4ECt6zn-D/view?usp=drive_link",   // S3 EP 7
      "https://drive.google.com/file/d/1berXWhpy_oPY6EudXsRXVr4UQKSQUNJI/view?usp=drive_link",   // S3 EP 8
      "https://drive.google.com/file/d/1SbNXmZTiURf28TOFqHltbE-yUG5pY1jl/view?usp=drive_link",   // S3 EP 9
      "https://drive.google.com/file/d/191lrPNtcB8ynw_Ji6Q-foFksxyWU8thF/view?usp=drive_link",   // S3 EP 10
      "https://drive.google.com/file/d/1UnRwIsq3f-nt5sXzglqsMYjLKmVL2ovp/view?usp=drive_link",   // S3 EP 11
      "https://drive.google.com/file/d/1E6EMZoLZvd-z7tu_yUkuSGIMc5ZJvX6j/view?usp=drive_link",   // S3 EP 12
      "https://drive.google.com/file/d/1m3TMnslU4P3rzFJvS1rYqgmVVuavdczu/view?usp=drive_link",   // S3 EP 13
      "https://drive.google.com/file/d/19eDrxPjKX1Wkf2y-B1RQ-XBY8ItRqfCf/view?usp=drive_link",   // S3 EP 14
      "https://drive.google.com/file/d/14GtlkxpS0bofOW6cutfoB0i3iZiPQAzi/view?usp=drive_link",   // S3 EP 15
      "https://drive.google.com/file/d/1uH2EI5NBX4QvHjwWeSg36-vBiHlWv0t0/view?usp=drive_link",   // S3 EP 16
      "https://drive.google.com/file/d/1zoqLMJTpXiy9f-SAA9vmd0cjiBow4eVF/view?usp=drive_link",   // S3 EP 17
      "https://drive.google.com/file/d/1fT3RboT_QaPrconnp2Yg8iYFL_1SIIDw/view?usp=drive_link",   // S3 EP 18
      "https://drive.google.com/file/d/1n2QsKH5_TURV2qxZR6laYRqkL2njLnM9/view?usp=drive_link",   // S3 EP 19
      "https://drive.google.com/file/d/1oLn5qZ3L9j4pL1UDo1uRtlEsDI40AXex/view?usp=drive_link",   // S3 EP 20
      "https://drive.google.com/file/d/1Z1JMzwmvPLaymNQJ7FRttFD3q98uNSlf/view?usp=drive_link",   // S3 EP 21
      "https://drive.google.com/file/d/1HF9cFLStCl_EuyW23maGqW4IteDhPAya/view?usp=drive_link",   // S3 EP 22
      { label: "23-24", link: "https://drive.google.com/file/d/1v018O-0YHTqmP0nxa5c7SqepzG8Ozu9Y/view?usp=drive_link" },   // S3 EP 23-24
  // S3 EP 23-24
     
    ]},

    { name: "Season 4", episodes: [
      "https://drive.google.com/file/d/1nSRDzn3cSg8SSDvtPwEvPegRDLLWty6Z/view?usp=drive_link",   // S4 EP 1
      "https://drive.google.com/file/d/1vwABegpQt3t6vWk61xplzRrzFuY0xmVT/view?usp=drive_link",   // S4 EP 2
      "https://drive.google.com/file/d/1PC6Yj6L8wEf4ZclXs8sSfoMm2cWMv3xD/view?usp=drive_link",   // S4 EP 3
      "https://drive.google.com/file/d/19iWQUYGH7uyrgTgb1NOsVEzUkhPsx84F/view?usp=drive_link",   // S4 EP 4
      "https://drive.google.com/file/d/1dNRbi_f4oF14inbe-o8r3uHtSRWH2q0i/view?usp=drive_link",   // S4 EP 5
      "https://drive.google.com/file/d/1PTPT5_V_b3CRDmkUoGMizK8g5-ae2N49/view?usp=drive_link",   // S4 EP 6
      "https://drive.google.com/file/d/1CWzSWcMOTA1QBmGoDarzPTj5v_mZPbqs/view?usp=drive_link",   // S4 EP 7
      "https://drive.google.com/file/d/14JDAAOMOc8J_S2sopP1v_ftQo7Ncy_J8/view?usp=drive_link",   // S4 EP 8
      "https://drive.google.com/file/d/1peyXK9AHMRj9FZkS-ovpmpBtaPTnr70n/view?usp=drive_link",   // S4 EP 9
      "https://drive.google.com/file/d/1joWYuY2DY_Zgf1vkXheg0TERdf2DISk_/view?usp=drive_link",   // S4 EP 10
      "https://drive.google.com/file/d/194EZrWWCueiCMRXVChFFxLqcrfC0ZVT5/view?usp=drive_link",   // S4 EP 11
      "https://drive.google.com/file/d/1L4uNAk2uymp8EDY3cQUjyqsBzK6IXcL-/view?usp=drive_link",   // S4 EP 12
      "https://drive.google.com/file/d/1HjyBcB7r0tTCYOHxeBf13N4WFXs7rQli/view?usp=drive_link",   // S4 EP 13
      "https://drive.google.com/file/d/1EvdgAtxqhzZoohy_6hzEimVmNW3AGo4V/view?usp=drive_link",   // S4 EP 14
      "https://drive.google.com/file/d/1zv4hjU-VimpEodG8y9gZaCP32_EHGGO5/view?usp=drive_link",   // S4 EP 15
      "https://drive.google.com/file/d/17fjTlcWXqfhwGIhsjxKmHAGhJpFF379J/view?usp=drive_link",   // S4 EP 16
      "https://drive.google.com/file/d/1XeNaXAolgctXOKQtdi_xeUm28SmRyXQQ/view?usp=drive_link",   // S4 EP 17
      "https://drive.google.com/file/d/1Oxsew_HafIt6GFFSzNpoYZT4ebxe990t/view?usp=drive_link",   // S4 EP 18
      "https://drive.google.com/file/d/1g_2AsLWbbty1FHPDYf7vr4O5kB0YHMQT/view?usp=drive_link",   // S4 EP 19
      "https://drive.google.com/file/d/1EWFhDI4N8-Zm9VYFeHRzTigWH24Qw3eV/view?usp=drive_link",   // S4 EP 20
      "https://drive.google.com/file/d/1HrJa1sLhSozpE8mGjds9r-8ZGSvrI76j/view?usp=drive_link",   // S4 EP 21
      "https://drive.google.com/file/d/1uf7zBB2_ybwLRLzWKsepKFtfcLAy1w1r/view?usp=drive_link",   // S4 EP 22
      "https://drive.google.com/file/d/1xwi8xjCBdBr69r-InJ8CzLtsgdDnQbtN/view?usp=drive_link",   // S4 EP 23
      "https://drive.google.com/file/d/1Pi5oWa1Gb-MAxySZecke8pM3F_uKiH5-/view?usp=drive_link",   // S4 EP 24
    ]},

    { name: "Season 5", episodes: [
      "https://drive.google.com/file/d/1fMixZ6gtjmse5pqJ0tbNGQO8mBVX1vyF/view?usp=drive_link",   // S5 EP 1
      "https://drive.google.com/file/d/1BJmj9dxnmhoCE4Mcypn5QIH6yVi3Jk1c/view?usp=drive_link",   // S5 EP 2
      "https://drive.google.com/file/d/1t9YBehoM9UPb8NI63gM7gouyPCSKvLwg/view?usp=drive_link",   // S5 EP 3
      "https://drive.google.com/file/d/1hB7AwY05t5g48-YY_Q9MFi_g2UHiP-ZD/view?usp=drive_link",   // S5 EP 4
      "https://drive.google.com/file/d/1_b7ZlAlqK2fl23RvkuHLp1N6tS43T7uR/view?usp=drive_link",   // S5 EP 5
      "https://drive.google.com/file/d/1aaow4NoWqvtD7X0vWSGVXRr_4Up4KhRH/view?usp=drive_link",   // S5 EP 6
      "https://drive.google.com/file/d/1nwVAO645kZzceVmSfo6lndR0hy6-df0a/view?usp=drive_link",   // S5 EP 7
      "https://drive.google.com/file/d/1kD_vkQjtYjthN8ac9qRwQlUiWinmsEEe/view?usp=drive_link",   // S5 EP 8
      "https://drive.google.com/file/d/1KVtaGkXvmeeIJpzINiQzdEU_zQdj2GRI/view?usp=drive_link",   // S5 EP 9
      "https://drive.google.com/file/d/1ArFLDZQYJmc0zWIH9ENEgIx8BKmJXbtj/view?usp=sharingS",   // S5 EP 10
      "https://drive.google.com/file/d/1dSC9oQUPrnlDUFnob9XICZzqDyDOaOPg/view?usp=drive_link",   // S5 EP 11
      "https://drive.google.com/file/d/1Fl6USss69lH7kR-Gu2_bo85LFb_BCsoe/view?usp=drive_link",   // S5 EP 12
      "https://drive.google.com/file/d/1-A6h1Dbb6_G6K0iFALFQ106H_md_5nQ2/view?usp=sharing",   // S5 EP 13
      "https://drive.google.com/file/d/15OsyiV9SpLOMub86O37y4MOFkSL0vpj3/view?usp=drive_link",   // S5 EP 14
      "https://drive.google.com/file/d/17kwtv3GN8GBCxJqWvKe6ZOP0mq90Y77I/view?usp=drive_link",   // S5 EP 15
      "https://drive.google.com/file/d/1qF70y8d0sGeHe-MaqsGpzVEAOGZI3PFR/view?usp=sharing",   // S5 EP 16
      "https://drive.google.com/file/d/1VtPRFH3xxlExu0MkOEi7-rYiNpNoBnCw/view?usp=drive_link",   // S5 EP 17
      "https://drive.google.com/file/d/1pg9mkJMWTyaCNigo1QNDHYR1UtaNL5Ju/view?usp=sharing",   // S5 EP 18
      "https://drive.google.com/file/d/1uGh1sI4aQH3UGB_koRaoFwKE5jCQYxQb/view?usp=drive_link",   // S5 EP 19
      "https://drive.google.com/file/d/12sM9gpw-_LMroRzhUyTkFQaDc6lMizYh/view?usp=drive_link",   // S5 EP 20
      "https://drive.google.com/file/d/1zcyeJZV0HJxrdgXfsXnEmXDQwr0h7g9K/view?usp=sharing",   // S5 EP 21
      "https://drive.google.com/file/d/1Bb8MWAPAQEoR0QniFhsUoqOkUZwesCso/view?usp=drive_link",   // S5 EP 22
    ]},

    { name: "Season 6", episodes: [
      "https://drive.google.com/file/d/15t7NQj8zSB8ZrVH7VUwqBMhcaGVgRt-H/view?usp=sharing",   // S6 EP 1
      "https://drive.google.com/file/d/1QQu0FCK4jfdqMD5umc9eqm8gF9gEwIuh/view?usp=drive_link",   // S6 EP 2
      "https://drive.google.com/file/d/179HrYe50p4iqSpg2QIQ9LCLgEsoseN8M/view?usp=sharing",   // S6 EP 3
      "https://drive.google.com/file/d/1utQauF-n_hoLx2xig0EMNLS0mOfPGv7X/view?usp=sharing",   // S6 EP 4
      "https://drive.google.com/file/d/14AwjrZ85fkTfUD1nP9IIzGPYdUfBXOrp/view?usp=sharing",   // S6 EP 5
      "https://drive.google.com/file/d/1pb5Kin4auuX39z4EpBK5en5w--5S5jC7/view?usp=sharing",   // S6 EP 6
      "https://drive.google.com/file/d/1xS_ZGF1C3eoMiJz0yZmVTmLxY6PdKsLI/view?usp=sharing",   // S6 EP 7
      "https://drive.google.com/file/d/1LFAjwfvBCpVsL4HeP64YiSd2hS0lEPlw/view?usp=sharing",   // S6 EP 8
      "https://drive.google.com/file/d/1RTXEl8JzjxSLQBPHPLGP5AL93nFFf3jM/view?usp=sharing",   // S6 EP 9
      "https://drive.google.com/file/d/1gWgKlcF-5YqPBkIX3K_RStw38DUBBckn/view?usp=sharing",   // S6 EP 10
      "https://drive.google.com/file/d/1eg3k6MMyrwhjcIiEE25MBlec_qHIJkgz/view?usp=sharing",   // S6 EP 11
      "https://drive.google.com/file/d/1cem6UlKqMgmqBvfF6lni95zqduNy7SI6/view?usp=sharing",   // S6 EP 12
      "https://drive.google.com/file/d/19xsmASYM8Ga3sjX_-3YMEgiGiI6Zmei4/view?usp=sharing",   // S6 EP 13
      "https://drive.google.com/file/d/1yBl2bLy1DbadaeCIvYEMPLFQow8nylpm/view?usp=sharing",   // S6 EP 14
      "https://drive.google.com/file/d/1exRJPMwbPiiy3q6os1vTl-pwyWp6weWr/view?usp=sharing",   // S6 EP 15
      "https://drive.google.com/file/d/1e8qHut4sGQSqhz78d4dVgVKxUZ3brmbj/view?usp=sharing",   // S6 EP 16
      "https://drive.google.com/file/d/10im07tU6sCYGJ0mVHF0FRt3hefQ4a6MS/view?usp=sharing",   // S6 EP 17
      "https://drive.google.com/file/d/1rndN3OdzXOy84a0b2rA81HQUtjMmeVzL/view?usp=sharing",   // S6 EP 18
      "https://drive.google.com/file/d/1yNglL9JkvmZfjHDEe1NoFOICcznW5N8j/view?usp=sharing",   // S6 EP 19
      "https://drive.google.com/file/d/17GfF98MxWb7RAbRzVtm4akCtRB5vDfwQ/view?usp=sharing",   // S6 EP 20
      "https://drive.google.com/file/d/1nCgOzIADBN8-SUG1tvcEuF8csW31Kk0x/view?usp=sharing",   // S6 EP 21
      "https://drive.google.com/file/d/1nN__3F1KrWq9sqfXnpaajzQtpHAQLha-/view?usp=drive_link",   // S6 EP 22
    ]},

    { name: "Season 7", episodes: [
      "https://drive.google.com/file/d/1LJSXb9FJa6KBXx2lBisFltjHyCZB96r8/view?usp=sharing",   // S7 EP 1
      "https://drive.google.com/file/d/1vEXKvJFdsMMLug7LBr-zvqqCxIYLyTpp/view?usp=sharing",   // S7 EP 2
      "https://drive.google.com/file/d/1tIoAGTC4lKGSiVQlI3prJClF7zrNDeIQ/view?usp=sharing",   // S7 EP 3
      "https://drive.google.com/file/d/10ExivnpawJKaYgZa6wtpbuPo9-WyAaeC/view?usp=sharing",   // S7 EP 4
      "https://drive.google.com/file/d/13qlejXFc9EPF7TYDDiQaE76S98vHK8WD/view?usp=sharing",   // S7 EP 5
      "https://drive.google.com/file/d/1rijkxJsmovCCtFFxup6mIxHlmEM1_wPC/view?usp=sharing",   // S7 EP 6
      "https://drive.google.com/file/d/1blyHNYW39c6GXKJ5lPPqiBwo8mo18Uu_/view?usp=sharing",   // S7 EP 7
      "https://drive.google.com/file/d/1aF8J1djP6A9hXnnTJbItIaUsKskOIRrC/view?usp=sharing",   // S7 EP 8
      "https://drive.google.com/file/d/1MRrXNngUFnRJ20h9uECChIWxhv3X-zIl/view?usp=sharing",   // S7 EP 9
      "https://drive.google.com/file/d/1jOVZUH0W6DkFghSLMvLomrNXRBXeJWJ2/view?usp=sharing",   // S7 EP 10
      "https://drive.google.com/file/d/1kRecdYhCV_BImJy2DeidU_0OhTdj9Ryr/view?usp=sharing",   // S7 EP 11
      "https://drive.google.com/file/d/10rvanmwZtFMKMdHvbhi7ds_MsO9nYTpw/view?usp=sharing",   // S7 EP 12
      "https://drive.google.com/file/d/1kDh5FrvSML0J5mWe55MwTQdirM_dVDda/view?usp=sharing",   // S7 EP 13
    ]}
  ],

  cast: [
    { name: "Simon Baker",     role: "Patrick Jane",   img: simonbaker },
    { name: "Robin Tunney",    role: "Teresa Lisbon",  img: robintunney },
    { name: "Tim Kang",        role: "Kimball Cho",    img: timkang },
    { name: "Owain Yeoman",    role: "Wayne Rigsby",   img: owainyeoman },
    { name: "Amanda Righetti", role: "Grace Van Pelt", img: amandarighetti }
  ]
},
crime101: {
  title: "Crime 101",
  director: "Bart Layton",
  genres: ["Crime", "Thriller"],
  pills: ["2026", "2H 19M", "IMDb —", "R"],
  overview:
    "A jewel thief whose careful heists along California's Highway 101 have baffled police crosses paths with a disillusioned insurance broker, while a determined detective closes in on the pattern. As the biggest score nears, the line between hunter and hunted begins to blur.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/12RI7GeiCjntKhZcsS4kpmgIP-P-tPos-/view?usp=drive_link",

  accent: "200, 36, 30",
  theme: {
    buttonColor: "#c8201e",
    buttonGlow: "rgba(212, 36, 32, 0.52)",
    lineColor: "#e8dcc0",
    backHover: "#c8201e",
    castHover: "#e8dcc0",
    cardHover: "#e8dcc0",
    playHover: "#e03430",
    cautionColor: "#efe2c0",
    textColor: "#f6f0e2",
    castRoleColor: "#a89c88",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 5, 4, 0.96) 0%, rgba(8, 5, 4, 0.55) 42%, transparent 68%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(200, 32, 30, 0.2) 0%, transparent 55%), linear-gradient(160deg, #2a1e18 0%, #080504 100%)",
    castBackground: "linear-gradient(180deg, #080504 0%, #1a1210 100%)",
    reviewsBackground: "linear-gradient(180deg, #1a1210 0%, #34241c 55%, #5a1816 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796985623/1407755_m9ymvc.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796985624/604889793745229893_ld4xuw.jpg",

 
trailers: [
  {
    id: "KeEHsuZ4Ja4",
    alt: "Official Trailer 2",
    thumb: "https://img.youtube.com/vi/KeEHsuZ4Ja4/hqdefault.jpg"
  },
{
  id: "asprHiU00tE",
  alt: "Official Multi-Audio Trailer",
  thumb: "https://img.youtube.com/vi/asprHiU00tE/hqdefault.jpg"
}

],


  cast: [
    { name: "Chris Hemsworth", role: "Mike Davis",            img: chrishemsworth },
    { name: "Mark Ruffalo",    role: "Det. Lou Lubesnick",    img: markruffalo },
    { name: "Halle Berry",     role: "Sharon Colvin",         img: halleberry },
    { name: "Barry Keoghan",   role: "Ormon",                 img: barrykeoghan },
    { name: "Monica Barbaro",  role: "Maya",                  img: monicabarbaro },
    { name: "Nick Nolte",      role: "Money",                 img: nicknolte },
    { name: "Corey Hawkins",   role: "Tillman",               img: coreyhawkins }
  ]
},

birdsofprey: {
  title: "Birds of Prey",
  director: "Cathy Yan",
  genres: ["Action", "Adventure", "Comedy", "Crime"],
  pills: ["2020", "1H 49M", "IMDb 6.1", "R"],
  overview:
    "After splitting with the Joker, Harley Quinn joins superheroes Black Canary, Huntress and Renee Montoya to save a young girl from an evil crime lord.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1nwF9bmaed8MjZ7sEbVQAH9XV615qncX0/view?usp=drive_link",

  accent: "232, 64, 138",
  theme: {
    buttonColor: "#e8408a",
    buttonGlow: "rgba(240, 70, 150, 0.55)",
    lineColor: "#2ac8a8",
    backHover: "#e8408a",
    castHover: "#2ac8a8",
    cardHover: "#2ac8a8",
    playHover: "#f85aa0",
    cautionColor: "#f8e060",
    textColor: "#f4f0f6",
    castRoleColor: "#a698b4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 4, 18, 0.93) 0%, rgba(6, 4, 18, 0.4) 38%, transparent 62%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 64, 138, 0.24) 0%, transparent 55%), linear-gradient(160deg, #0e4a48 0%, #060814 100%)",
    castBackground: "linear-gradient(180deg, #060814 0%, #0c2a40 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2a40 0%, #3a2a70 55%, #7a2a70 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796901586/wp5498996-birds-of-prey-4k-wallpapers_xrxzvb.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796901580/522839838006206158_ik1ji1.jpg",


trailers: [
  {
    id: "kGM4uYZzfu0",
    alt: "Official Trailer 1",
    thumb: "https://img.youtube.com/vi/kGM4uYZzfu0/hqdefault.jpg"
  },
  {
    id: "x3HbbzHK5Mc",
    alt: "Official Trailer 2",
    thumb: "https://img.youtube.com/vi/x3HbbzHK5Mc/hqdefault.jpg"
  }
],

  cast: [
    { name: "Margot Robbie",          role: "Harley Quinn",                 img: margotrobbie },
    { name: "Mary Elizabeth Winstead", role: "Helena Bertinelli / Huntress", img: maryelizabethwinstead },
    { name: "Jurnee Smollett",        role: "Dinah Lance / Black Canary",   img: jurneesmollett },
    { name: "Rosie Perez",            role: "Renee Montoya",                img: rosieperez },
    { name: "Chris Messina",          role: "Victor Zsasz",                 img: chrismessina },
    { name: "Ella Jay Basco",         role: "Cassandra Cain",               img: ellajaybasco },
    { name: "Ali Wong",               role: "Ellen Yee",                    img: aliwong },
    { name: "Ewan McGregor",          role: "Roman Sionis / Black Mask",    img: ewanmcgregor }
  ]
},

venomthelastdance: {
  title: "Venom: The Last Dance",
  director: "Kelly Marcel",
  genres: ["Action", "Adventure", "Sci-Fi", "Thriller"],
  pills: ["2024", "1H 49M", "IMDb 5.3", "PG-13"],
  overview:
    "Eddie and Venom are on the run. Hunted by both of their worlds and with the net closing in, the duo are forced into a devastating decision that will bring the curtains down on Venom and Eddie's last dance.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/15KNNrQ62Jmx302i_3-vjjePwQez0t2oh/view?usp=drive_link",

  accent: "232, 110, 36",
  theme: {
    buttonColor: "#e8661e",
    buttonGlow: "rgba(244, 116, 36, 0.55)",
    lineColor: "#6a86b8",
    backHover: "#e8661e",
    castHover: "#6a86b8",
    cardHover: "#6a86b8",
    playHover: "#f87c30",
    cautionColor: "#f6b888",
    textColor: "#eef0f6",
    castRoleColor: "#939ab0",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(3, 5, 14, 0.95) 0%, rgba(3, 5, 14, 0.45) 40%, transparent 65%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 102, 30, 0.24) 0%, transparent 55%), linear-gradient(160deg, #18264a 0%, #04060e 100%)",
    castBackground: "linear-gradient(180deg, #04060e 0%, #0e1630 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e1630 0%, #1c2a50 55%, #5a2a14 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796901601/wp14473214-venom-the-last-dance-movie-wallpapers_iad8eo.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796901586/Venom_3_The_Last_Dance_2024_P%C3%B3ster_Tom_Hardy_No%C3%A9_l9srsb.jpg",

  trailers: [
    
{
  id: "HyIyd9joTTc",
  alt: "Official Final Trailer",
  thumb: "https://img.youtube.com/vi/HyIyd9joTTc/hqdefault.jpg"
},
  {
    id: "__2bjWbetsA",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/__2bjWbetsA/hqdefault.jpg"
  }
  ],

  cast: [
    { name: "Tom Hardy",         role: "Eddie Brock / Venom",   img: tomhardy },
    { name: "Chiwetel Ejiofor",  role: "General Rex Strickland", img: chiwetelejiofor },
    { name: "Juno Temple",       role: "Dr. Teddy Payne",       img: junotemple },
    { name: "Rhys Ifans",        role: "Martin",                img: rhysifans },
    { name: "Stephen Graham",    role: "Detective Mulligan",    img: stephengraham },
    { name: "Peggy Lu",          role: "Mrs. Chen",             img: peggylu }
  ]
},

charliesangels: {
  title: "Charlie's Angels",
  director: "Elizabeth Banks",
  genres: ["Action", "Adventure", "Comedy"],
  pills: ["2019", "1H 58M", "IMDb 5.3", "PG-13"],
  overview:
    "When a young engineer blows the whistle on a dangerous technology, Charlie's Angels are called into action, putting their lives on the line to protect society.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/14hOKeVtoSZ-XqCTBUjzIryLTIzYVITUK/view?usp=sharing",

  accent: "224, 150, 110",
  theme: {
    buttonColor: "#d98a60",
    buttonGlow: "rgba(232, 150, 108, 0.52)",
    lineColor: "#4aa0e0",
    backHover: "#d98a60",
    castHover: "#4aa0e0",
    cardHover: "#4aa0e0",
    playHover: "#ea9c72",
    cautionColor: "#f2c8a8",
    textColor: "#f2f6fa",
    castRoleColor: "#92a6bc",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 12, 28, 0.95) 0%, rgba(4, 12, 28, 0.5) 42%, transparent 68%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(224, 150, 110, 0.22) 0%, transparent 55%), linear-gradient(160deg, #123a72 0%, #040a18 100%)",
    castBackground: "linear-gradient(180deg, #040a18 0%, #0c2248 100%)",
    reviewsBackground: "linear-gradient(180deg, #0c2248 0%, #164a8a 55%, #6a3a2a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797040287/charlie_bdliix.webp",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797039321/Poster___CHARLIE_S_ANGLES_2019_drkmg6.jpg",


trailers: [
  {
    id: "RSUq4VfWfjE",
    alt: "Official Trailer - Sony Pictures",
    thumb: "https://img.youtube.com/vi/RSUq4VfWfjE/hqdefault.jpg"
  },
  {
    id: "d0b0owXWGdo",
    alt: "Official Trailer - Sony Pictures India",
    thumb: "https://img.youtube.com/vi/d0b0owXWGdo/hqdefault.jpg"
  }
],


  cast: [
    { name: "Kristen Stewart", role: "Sabina Wilson",       img: kristenstewart },
    { name: "Naomi Scott",     role: "Elena Houghlin",      img: naomiscott },
    { name: "Ella Balinska",   role: "Jane Kano",           img: ellabalinska },
    { name: "Elizabeth Banks", role: "Rebekah Bosley",      img: elizabethbanks },
    { name: "Patrick Stewart", role: "John Bosley",         img: patrickstewart },
    { name: "Djimon Hounsou",  role: "Edgar Bosley",        img: djimonhounsou },
    { name: "Sam Claflin",     role: "Alexander Brock",     img: samclaflin },
    { name: "Noah Centineo",   role: "Langston",            img: noahcentineo }
  ]
},

evildead: {
  title: "Evil Dead",
  director: "Fede Álvarez",
  genres: ["Horror", "Supernatural"],
  pills: ["2013", "1H 31M", "IMDb 6.5", "R"],
  overview:
    "Five friends head to a remote cabin, where the discovery of a Book of the Dead unwittingly summons up dormant demons living in the nearby woods, which possess the youngsters one by one.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/15FjBz_Ejbh2S6mQA7r3h7BBQuNVeU-yv/view?usp=drive_link",

  accent: "200, 40, 36",
  theme: {
    buttonColor: "#c02a24",
    buttonGlow: "rgba(212, 38, 32, 0.55)",
    lineColor: "#b8e8d0",
    backHover: "#c02a24",
    castHover: "#b8e8d0",
    cardHover: "#b8e8d0",
    playHover: "#dc3a32",
    cautionColor: "#d4f0e0",
    textColor: "#f0f2ee",
    castRoleColor: "#a09690",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 3, 3, 0.96) 0%, rgba(6, 3, 3, 0.5) 42%, transparent 68%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(192, 42, 36, 0.24) 0%, transparent 55%), linear-gradient(160deg, #3a1210 0%, #070303 100%)",
    castBackground: "linear-gradient(180deg, #070303 0%, #1c0c0a 100%)",
    reviewsBackground: "linear-gradient(180deg, #1c0c0a 0%, #3a1612 55%, #4a2020 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796901587/5725631_cfyw1w.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797039339/1134062749955362137_lxakvo.jpg",


trailers: [
  {
    id: "vTGHA33Xyh4",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/vTGHA33Xyh4/hqdefault.jpg"
  },
  {
    id: "skFEJkKHB9Q",
    alt: "Red Band Trailer 2",
    thumb: "https://img.youtube.com/vi/skFEJkKHB9Q/hqdefault.jpg"
  },
  {
    id: "8k9h0yE0XIg",
    alt: "Scalding Shower - Movie Clip",
    thumb: "https://img.youtube.com/vi/8k9h0yE0XIg/hqdefault.jpg"
  }
],
  cast: [
    { name: "Jane Levy",          role: "Mia",     img: janelevy },
    { name: "Shiloh Fernandez",   role: "David",   img: shilohfernandez },
    { name: "Lou Taylor Pucci",   role: "Eric",    img: loutaylorpucci },
    { name: "Jessica Lucas",      role: "Olivia",  img: jessicalucas },
    { name: "Elizabeth Blackmore", role: "Natalie", img: elizabethblackmore }
  ]
},

thehungergamesballad: {
  title: "The Hunger Games: The Ballad of Songbirds & Snakes",
  director: "Francis Lawrence",
  genres: ["Action", "Adventure", "Drama", "Sci-Fi"],
  pills: ["2023", "2H 37M", "IMDb 7.2", "PG-13"],
  overview:
    "Coriolanus Snow mentors and develops feelings for the female District 12 tribute during the 10th Hunger Games, as he fights to secure a future for himself and his family.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1C2_Z24nMfGYez0bGPsr4s0zr1g5Jx8W7/view?usp=drive_link",

  accent: "224, 160, 50",
  theme: {
    buttonColor: "#d89a2a",
    buttonGlow: "rgba(232, 168, 50, 0.52)",
    lineColor: "#c0382e",
    backHover: "#d89a2a",
    castHover: "#c0382e",
    cardHover: "#c0382e",
    playHover: "#eaae3c",
    cautionColor: "#f0cc88",
    textColor: "#f6eee0",
    castRoleColor: "#aa9880",
    buttonTextColor: "#111111",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(12, 6, 3, 0.96) 0%, rgba(12, 6, 3, 0.48) 40%, transparent 66%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(192, 56, 46, 0.22) 0%, transparent 55%), linear-gradient(160deg, #4a2c12 0%, #0c0604 100%)",
    castBackground: "linear-gradient(180deg, #0c0604 0%, #26160a 100%)",
    reviewsBackground: "linear-gradient(180deg, #26160a 0%, #4a2c12 55%, #5a1a16 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796901592/the-hunger-games-3840x2160-13488_fs3nf1.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1796985630/The_Hunger_Games__The_Ballad_of_Songbirds_and_Snakes_2023_l0qj3e.jpg",


trailers: [
  {
    id: "RDE6Uz73A7g",
    alt: "Official Trailer",
    thumb: "https://img.youtube.com/vi/RDE6Uz73A7g/hqdefault.jpg"
  },
  {
    id: "NxW_X4kzeus",
    alt: "Official Trailer 2",
    thumb: "https://img.youtube.com/vi/NxW_X4kzeus/hqdefault.jpg"
  },
  {
    id: "kqS5HLMZRvo",
    alt: "Official Movie Clip - Run",
    thumb: "https://img.youtube.com/vi/kqS5HLMZRvo/hqdefault.jpg"
  }
],
  cast: [
    { name: "Tom Blyth",           role: "Coriolanus Snow",          img: tomblyth },
    { name: "Rachel Zegler",       role: "Lucy Gray Baird",          img: rachelzegler },
    { name: "Hunter Schafer",      role: "Tigris Snow",              img: hunterschafer },
    { name: "Jason Schwartzman",   role: "Lucky Flickerman",         img: jasonschwartzman },
    { name: "Peter Dinklage",      role: "Casca Highbottom",         img: peterdinklage },
    { name: "Josh Andrés Rivera",  role: "Sejanus Plinth",           img: joshandresrivera },
    { name: "Viola Davis",         role: "Dr. Volumnia Gaul",        img: violadavis }
  ]
},

theblackphone: {
  title: "The Black Phone",
  director: "Scott Derrickson",
  genres: ["Horror", "Thriller"],
  pills: ["2021", "1H 43M", "IMDb 6.9", "R"],
  overview:
    "After being abducted by a masked killer and locked in a soundproof basement, a 13-year-old boy starts receiving calls on a disconnected phone from the killer's previous victims.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1j70OHeIW07xYrr-xLY3PalktufMbhIsn/view?usp=sharing",

  accent: "190, 30, 36",
  theme: {
    buttonColor: "#b0202a",
    buttonGlow: "rgba(204, 32, 40, 0.55)",
    lineColor: "#d8cdb0",
    backHover: "#b0202a",
    castHover: "#d8cdb0",
    cardHover: "#d8cdb0",
    playHover: "#cc2e38",
    cautionColor: "#e6dcc0",
    textColor: "#f2ece4",
    castRoleColor: "#a39688",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(5, 3, 3, 0.96) 0%, rgba(5, 3, 3, 0.5) 40%, transparent 66%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(176, 32, 42, 0.24) 0%, transparent 55%), linear-gradient(160deg, #34100f 0%, #070303 100%)",
    castBackground: "linear-gradient(180deg, #070303 0%, #1a0b0a 100%)",
    reviewsBackground: "linear-gradient(180deg, #1a0b0a 0%, #341410 55%, #4a1418 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596650/1260807_lci6ce.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596645/The_Black_Phone_2021_knxmvx.jpg",

trailers: [
    {
        id: "3eGP6im8AZA",
        alt: "Official Trailer - Universal Pictures",
        thumb: "https://img.youtube.com/vi/3eGP6im8AZA/hqdefault.jpg"
    },
    {
        id: "RrgBwj3hKFg",
        alt: "Official Trailer - Universal Pictures Australia",
        thumb: "https://img.youtube.com/vi/RrgBwj3hKFg/hqdefault.jpg"
    }
],
  cast: [
    { name: "Mason Thames",      role: "Finney Shaw",       img: masonthames },
    { name: "Madeleine McGraw",  role: "Gwen Shaw",         img: madeleinemcgraw },
    { name: "Ethan Hawke",       role: "The Grabber",       img: ethanhawke },
    { name: "Jeremy Davies",     role: "Terrence",          img: jeremydavies },
    { name: "James Ransone",     role: "Max",               img: jamesransone },
    { name: "E. Roger Mitchell", role: "Detective Wright",  img: erogermitchell },
    { name: "Miguel Mora",       role: "Robin Arellano",    img: miguelmora }
  ]
},

blackphone2: {
  title: "Black Phone 2",
  director: "Scott Derrickson",
  genres: ["Horror", "Mystery", "Thriller"],
  pills: ["2025", "1H 54M", "IMDb —", "R"],
  overview:
    "Four years after the first film, Finn struggles with trauma while his sister Gwen is haunted by visions of murdered boys at a remote winter camp. As the two travel there to learn why, they discover that the dead Grabber's influence has returned.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1Big8mvw1CATHTJ--9Xn9F9ZmPXCWh65t/view?usp=sharing",

  accent: "120, 160, 190",
  theme: {
    buttonColor: "#5a8ab0",
    buttonGlow: "rgba(100, 150, 190, 0.5)",
    lineColor: "#b4d0e4",
    backHover: "#b0202a",
    castHover: "#b4d0e4",
    cardHover: "#b4d0e4",
    playHover: "#7aa6c8",
    cautionColor: "#cfe2f0",
    textColor: "#eef4f8",
    castRoleColor: "#8fa2b2",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 12, 20, 0.96) 0%, rgba(6, 12, 20, 0.58) 44%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(176, 32, 42, 0.18) 0%, transparent 55%), linear-gradient(160deg, #1e3a52 0%, #060c14 100%)",
    castBackground: "linear-gradient(180deg, #060c14 0%, #0e1c2c 100%)",
    reviewsBackground: "linear-gradient(180deg, #0e1c2c 0%, #1e3a52 60%, #3a1a24 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596646/the-grabber-black-3840x2160-23026_nufvyw.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596651/820218150932497872_wslvz5.jpg",

trailers: [
    {
        id: "v0kqkRZHqk4",
        alt: "Official Trailer - Universal Pictures",
        thumb: "https://img.youtube.com/vi/v0kqkRZHqk4/hqdefault.jpg"
    },
    {
        id: "DdR-gzFZoDk",
        alt: "Official Trailer 2 - Universal Pictures",
        thumb: "https://img.youtube.com/vi/DdR-gzFZoDk/hqdefault.jpg"
    }
],
  cast: [
    { name: "Mason Thames",     role: "Finney Shaw",   img: masonthames },
    { name: "Madeleine McGraw", role: "Gwen Shaw",     img: madeleinemcgraw },
    { name: "Ethan Hawke",      role: "The Grabber",   img: ethanhawke },
    { name: "Jeremy Davies",    role: "Terrence",      img: jeremydavies },
    { name: "Demián Bichir",    role: "Mando",         img: demianbichir },
    { name: "Miguel Mora",      role: "Ernesto",       img: miguelmora },
    { name: "Arianna Rivas",    role: "Mustang",       img: ariannarivas },
    { name: "Anna Lore",        role: "Hope",          img: annalore }
  ]
},

driftinghome: {
  title: "Drifting Home",
  director: "Hiroyasu Ishida",
  genres: ["Animation", "Adventure", "Fantasy"],
  pills: ["2022", "1H 59M", "IMDb 6.3", "PG"],
  overview:
    "Childhood friends Kosuke and Natsume, along with their classmates, explore a housing complex that is about to be demolished. When heavy rain falls, the whole complex suddenly drifts away into an endless ocean, and the children must survive and find a way home.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/17Yi9M4KpwlufeFPecjpizgXr1pkOGKXO/view?usp=sharing",

  accent: "40, 150, 200",
  theme: {
    buttonColor: "#1f94c8",
    buttonGlow: "rgba(40, 160, 210, 0.5)",
    lineColor: "#8fdcf0",
    backHover: "#1f94c8",
    castHover: "#8fdcf0",
    cardHover: "#8fdcf0",
    playHover: "#3fb0e0",
    cautionColor: "#bfeaf6",
    textColor: "#eef9fd",
    castRoleColor: "#8db4c4",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 18, 32, 0.97) 0%, rgba(4, 18, 32, 0.62) 42%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(60, 190, 210, 0.2) 0%, transparent 55%), linear-gradient(160deg, #0c3a56 0%, #04121f 100%)",
    castBackground: "linear-gradient(180deg, #04121f 0%, #09263a 100%)",
    reviewsBackground: "linear-gradient(180deg, #09263a 0%, #0c3f5c 60%, #0f5266 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596633/wp11452509-drifting-home-wallpapers_b5h27m.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596632/Drifting_Home_Netflix_q8nnyp.jpg",
trailers: [
  { id: "BSE2KGU5png", alt: "Official Trailer", thumb: "https://img.youtube.com/vi/BSE2KGU5png/hqdefault.jpg" },
  { id: "nZ3SUUtymJw", alt: "Official Teaser 2", thumb: "https://img.youtube.com/vi/nZ3SUUtymJw/hqdefault.jpg" },
  { id: "6uTVY5E7JYM", alt: "Official Teaser 3", thumb: "https://img.youtube.com/vi/6uTVY5E7JYM/hqdefault.jpg" }
],


  cast: [
    { name: "Mutsumi Tamura",  role: "Kosuke Kumagai (voice)",   img: mutsumitamura },
    { name: "Asami Seto",      role: "Natsume Tonai (voice)",    img: asamiseto },
    { name: "Ayumu Murase",    role: "Noppo (voice)",            img: ayumumurase },
    { name: "Daiki Yamashita", role: "Yuzuru Tachibana (voice)", img: daikiyamashita },
    { name: "Yumiko Kobayashi",role: "Taishi Koiwai (voice)",    img: yumikokobayashi },
    { name: "Inori Minase",    role: "Reina Hama (voice)",       img: inoriminase },
    { name: "Kana Hanazawa",   role: "Shuri Ando (voice)",       img: kanahanazawa }
  ]
},

nightcrawler: {
  title: "Nightcrawler",
  director: "Dan Gilroy",
  genres: ["Crime", "Drama", "Thriller"],
  pills: ["2014", "1H 57M", "IMDb 7.8", "R"],
  overview:
    "Lou Bloom, a driven and sociopathic young man desperate for work, discovers the world of L.A. crime journalism. He starts filming car crashes and violent crimes for a local news station, and soon crosses every line to get the most shocking footage.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1QUIHUr8EjSP0cnIcors-ddYfjDjlFu26/view?usp=sharing",

  accent: "212, 224, 74",
  theme: {
    buttonColor: "#d4e04a",
    buttonTextColor: "#111111",
    buttonGlow: "rgba(212, 224, 74, 0.45)",
    lineColor: "#d4e04a",
    backHover: "#d4e04a",
    castHover: "#d4e04a",
    cardHover: "#d4e04a",
    playHover: "#e6f066",
    cautionColor: "#e6ee9a",
    textColor: "#eef0e4",
    castRoleColor: "#98a082",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 9, 5, 0.97) 0%, rgba(6, 9, 5, 0.55) 42%, transparent 68%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(212, 224, 74, 0.14) 0%, transparent 55%), linear-gradient(160deg, #1d2410 0%, #060905 100%)",
    castBackground: "linear-gradient(180deg, #060905 0%, #11170a 100%)",
    reviewsBackground: "linear-gradient(180deg, #11170a 0%, #222c10 60%, #343f12 100%)"
  },

  hero: "nightcrawler.jpg",
  poster: "nightcrawler_poster.jpg",

trailers: [
  { id: "VPDErRzsl-0", alt: "Official Trailer", thumb: "https://img.youtube.com/vi/VPDErRzsl-0/hqdefault.jpg" },
  { id: "w0euFxD7zHc", alt: "Official Trailer 2", thumb: "https://img.youtube.com/vi/w0euFxD7zHc/hqdefault.jpg" },
  { id: "1lEdwqwOttg", alt: "Official Teaser", thumb: "https://img.youtube.com/vi/1lEdwqwOttg/hqdefault.jpg" }
],


  cast: [
    { name: "Jake Gyllenhaal", role: "Louis Bloom",    img: jakegyllenhaal },
    { name: "Rene Russo",      role: "Nina Romina",    img: reneerusso },
    { name: "Riz Ahmed",       role: "Rick",           img: rizahmed },
    { name: "Bill Paxton",     role: "Joe Loder",      img: billpaxton },
    { name: "Ann Cusack",      role: "Jean Cusack",    img: anncusack },
    { name: "Kevin Rahm",      role: "Frank Kruse",    img: kevinrahm },
    { name: "Michael Hyatt",   role: "Linda",          img: michaelhyatt }
  ]
},

lookback: {
  title: "Look Back",
  director: "Kiyotaka Oshiyama",
  genres: ["Animation", "Drama"],
  pills: ["2024", "58M", "IMDb —", "NR"],
  overview:
    "Fujino, a confident fourth-grader whose manga strip is the star of her school newspaper, is shaken when a shy classmate, Kyomoto, submits a far more skilled strip. What starts as jealousy grows into an unlikely partnership built on their shared love of drawing.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1qcxn6nLZgDUZTTmpHT3zRnfhULz7hEcK/view?usp=sharing",

  accent: "232, 148, 74",
  theme: {
    buttonColor: "#d9833f",
    buttonTextColor: "#111111",
    buttonGlow: "rgba(232, 148, 74, 0.45)",
    lineColor: "#f0c89a",
    backHover: "#d9638f",
    castHover: "#f0c89a",
    cardHover: "#f0c89a",
    playHover: "#ee9a52",
    cautionColor: "#f6dcc0",
    textColor: "#f6efe8",
    castRoleColor: "#b0a095",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(20, 15, 13, 0.97) 0%, rgba(20, 15, 13, 0.55) 40%, transparent 66%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(217, 99, 143, 0.16) 0%, transparent 55%), linear-gradient(160deg, #3a2a22 0%, #14100d 100%)",
    castBackground: "linear-gradient(180deg, #14100d 0%, #251c17 100%)",
    reviewsBackground: "linear-gradient(180deg, #251c17 0%, #3c2a20 60%, #4a2c26 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596637/1382259_m69xfx.png",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596644/zybN4eUlqhnNeblI1cqjs97JhvO_icybvf.jpg",

trailers: [
  { id: "gH6zVJVHEaM", alt: "Official Japanese Trailer", thumb: "https://img.youtube.com/vi/gH6zVJVHEaM/hqdefault.jpg" },
  { id: "jIY8hc7n-tQ", alt: "Official Trailer 1", thumb: "https://img.youtube.com/vi/jIY8hc7n-tQ/hqdefault.jpg" },
  { id: "X2aE3DtSO98", alt: "Official Trailer 2", thumb: "https://img.youtube.com/vi/X2aE3DtSO98/hqdefault.jpg" }
],

  cast: [
    { name: "Yuumi Kawai",      role: "Fujino (voice)",          img: yuumikawai },
    { name: "Mizuki Yoshida",   role: "Kyomoto (voice)",         img: mizukiyoshida },
    { name: "Yoichiro Saito",   role: "Homeroom Teacher (voice)", img: yoichirosaito }
  ]
},

kikisdeliveryservice: {
  title: "Kiki's Delivery Service",
  director: "Hayao Miyazaki",
  genres: ["Animation", "Fantasy", "Family"],
  pills: ["1989", "1H 43M", "IMDb 7.8", "G"],
  overview:
    "A young witch, on her mandatory year of independent life, finds it hard to fit into a new seaside town while she supports herself by running an air courier service with her talking black cat, Jiji.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1n2eHzLdUAEsHkXfrjexmDvPcXYXUB89d/view?usp=sharing",

  accent: "210, 58, 42",
  theme: {
    buttonColor: "#d23a2a",
    buttonGlow: "rgba(214, 62, 44, 0.5)",
    lineColor: "#e8b878",
    backHover: "#d23a2a",
    castHover: "#e8b878",
    cardHover: "#e8b878",
    playHover: "#e65240",
    cautionColor: "#f2d4a4",
    textColor: "#f8efe4",
    castRoleColor: "#b09a82",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(22, 12, 7, 0.97) 0%, rgba(22, 12, 7, 0.6) 42%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(210, 58, 42, 0.2) 0%, transparent 55%), linear-gradient(160deg, #4a2812 0%, #160c06 100%)",
    castBackground: "linear-gradient(180deg, #160c06 0%, #2a170b 100%)",
    reviewsBackground: "linear-gradient(180deg, #2a170b 0%, #4a2812 60%, #5a2c18 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596625/805913_qst3ui.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596625/Kiki_s_Delivery_Service_1989_leihwy.jpg",

trailers: [
  { id: "t6-fT0hjTvc", alt: "Official English Trailer", thumb: "https://img.youtube.com/vi/t6-fT0hjTvc/hqdefault.jpg" },
  { id: "4bG17OYs-GA", alt: "Official Trailer", thumb: "https://img.youtube.com/vi/4bG17OYs-GA/hqdefault.jpg" },
  { id: "96xQH-wpqf8", alt: "Japanese Trailer", thumb: "https://img.youtube.com/vi/96xQH-wpqf8/hqdefault.jpg" }
],

  cast: [
    { name: "Minami Takayama", role: "Kiki / Ursula (voice)",   img: minamitakayama },
    { name: "Rei Sakuma",      role: "Jiji (voice)",            img: reisakuma },
    { name: "Kappei Yamaguchi",role: "Tombo (voice)",           img: kappeiyamaguchi },
    { name: "Keiko Toda",      role: "Osono (voice)",           img: keikotoda },
    { name: "Mieko Nobusawa",  role: "Kokiri (voice)",          img: miekonobusawa },
    { name: "Koichi Yamadera", role: "Fukuo (voice)",           img: koichiyamadera },
    { name: "Haruko Kato",     role: "Madame (voice)",          img: harukokato }
  ]
},

fivecentimeterspersecond: {
  title: "5 Centimeters per Second",
  director: "Makoto Shinkai",
  genres: ["Animation", "Drama", "Romance"],
  pills: ["2007", "1H 3M", "IMDb 7.5", "NR"],
  overview:
    "A story told in three parts about Takaki Toono and Akari Shinohara, childhood friends who are separated by distance and time. As the years pass, their lives and feelings drift apart in ways neither of them can stop.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1w6CmaSrg7fWU3dKQbRBnJUS3nMdgHTQz/view?usp=sharing",

  accent: "214, 120, 180",
  theme: {
    buttonColor: "#c46aa8",
    buttonGlow: "rgba(204, 110, 172, 0.5)",
    lineColor: "#f0b4d8",
    backHover: "#c46aa8",
    castHover: "#f0b4d8",
    cardHover: "#f0b4d8",
    playHover: "#d884bc",
    cautionColor: "#f6cfe6",
    textColor: "#f6eefa",
    castRoleColor: "#a794b8",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(10, 10, 32, 0.97) 0%, rgba(10, 10, 32, 0.58) 42%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(214, 120, 180, 0.2) 0%, transparent 55%), linear-gradient(160deg, #26204e 0%, #090920 100%)",
    castBackground: "linear-gradient(180deg, #090920 0%, #15133a 100%)",
    reviewsBackground: "linear-gradient(180deg, #15133a 0%, #2a2058 60%, #46245c 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596626/804299_ijxbwp.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596626/5_Centimeters_Per_Second_ivnqv1.jpg",

  trailers: [
    { id: "", alt: "Official Trailer", thumb: "" },
    { id: "", alt: "Trailer Clip 2",   thumb: "" },
    { id: "", alt: "Trailer Clip 3",   thumb: "" }
  ],

  cast: [
    { name: "Kenji Mizuhashi", role: "Takaki Toono (voice)",     img: kenjimizuhashi },
    { name: "Yoshimi Kondo",   role: "Akari Shinohara (voice)",  img: yoshimikondo },
    { name: "Satomi Hanamura", role: "Kanae Sumida (voice)",     img: satomihanamura },
    { name: "Ayaka Onoue",     role: "Risa Mizuno (voice)",      img: ayakaonoue }
  ]
},

graveofthefireflies: {
  title: "Grave of the Fireflies",
  director: "Isao Takahata",
  genres: ["Animation", "Drama", "War"],
  pills: ["1988", "1H 29M", "IMDb 8.5", "NR"],
  overview:
    "Near the end of World War II, teenager Seita and his little sister Setsuko are left homeless after an air raid destroys their city. They struggle to survive on their own as food runs out and the world around them turns cold.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1ie2IYD0JZyDzqTZqtoeSxfGkVNEuMtSw/view?usp=drive_link",

  accent: "232, 184, 58",
  theme: {
    buttonColor: "#e8b83a",
    buttonTextColor: "#111111",
    buttonGlow: "rgba(232, 184, 58, 0.45)",
    lineColor: "#e8c870",
    backHover: "#c8452a",
    castHover: "#e8c870",
    cardHover: "#e8c870",
    playHover: "#f2c84e",
    cautionColor: "#f2dc9a",
    textColor: "#f6efe2",
    castRoleColor: "#a89878",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(8, 5, 3, 0.96) 0%, rgba(8, 5, 3, 0.5) 38%, transparent 64%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(232, 184, 58, 0.15) 0%, transparent 55%), linear-gradient(160deg, #2c1c0c 0%, #070403 100%)",
    castBackground: "linear-gradient(180deg, #070403 0%, #150d06 100%)",
    reviewsBackground: "linear-gradient(180deg, #150d06 0%, #2c1c0c 60%, #3c1e12 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596626/500369_vjx4in.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596624/Grave_of_the_firevlies_gwjv49.jpg",

trailers: [
  { id: "lhlh7JVcTt8", alt: "Official Netflix Trailer", thumb: "https://img.youtube.com/vi/lhlh7JVcTt8/hqdefault.jpg" },
  { id: "4vPeTSRd580", alt: "Official Trailer", thumb: "https://img.youtube.com/vi/4vPeTSRd580/hqdefault.jpg" },
  { id: "", alt: "Trailer Clip 3", thumb: "" }
],

  cast: [
    { name: "Tsutomu Tatsumi",   role: "Seita (voice)",      img: tsutomutatsumi },
    { name: "Ayano Shiraishi",   role: "Setsuko (voice)",    img: ayanoshiraishi },
    { name: "Yoshiko Shinohara", role: "Mother (voice)",     img: yoshikoshinohara },
    { name: "Akemi Yamaguchi",   role: "Aunt (voice)",       img: akemiyamaguchi }
  ]
},

tunneltosummer: {
  title: "The Tunnel to Summer, the Exit of Goodbyes",
  director: "Tomohisa Taguchi",
  genres: ["Animation", "Fantasy", "Romance"],
  pills: ["2022", "1H 25M", "IMDb 7.1", "TV-14"],
  overview:
    "Kaoru Tono hears a rumor about the Urashima Tunnel, which can grant any wish, but at a price: whoever goes inside loses years of their life. When he enters it to bring back his lost sister, he meets Anzu, a classmate with a wish of her own.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1HTyu6UQhQUZmw8TqSkdny78e-fITIVWn/view?usp=sharing",

  accent: "58, 154, 217",
  theme: {
    buttonColor: "#3a9ad9",
    buttonGlow: "rgba(58, 160, 224, 0.5)",
    lineColor: "#a4d8f4",
    backHover: "#f0b82a",
    castHover: "#a4d8f4",
    cardHover: "#a4d8f4",
    playHover: "#5cb2ea",
    cautionColor: "#c8e8f8",
    textColor: "#eef7fd",
    castRoleColor: "#8ca8bc",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(5, 14, 28, 0.97) 0%, rgba(5, 14, 28, 0.6) 42%, transparent 70%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 184, 42, 0.14) 0%, transparent 55%), linear-gradient(160deg, #123a60 0%, #050e1c 100%)",
    castBackground: "linear-gradient(180deg, #050e1c 0%, #0b2240 100%)",
    reviewsBackground: "linear-gradient(180deg, #0b2240 0%, #123a60 60%, #1a4a6a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596625/wp13392419-the-tunnel-to-summer-the-exit-of-goodbyes-wallpapers_bp9xt5.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596624/Anime_The_tunnel_to_summer_the_exit_of_goodbyes_z335tk.jpg",

  trailers: [
    { id: "", alt: "Official Trailer", thumb: "" },
    { id: "", alt: "Trailer Clip 2",   thumb: "" },
    { id: "", alt: "Trailer Clip 3",   thumb: "" }
  ],

  cast: [
    { name: "Oji Suzuka",       role: "Kaoru Tono (voice)",         img: ojisuzuka },
    { name: "Marie Iitoyo",     role: "Anzu Hanashiro (voice)",     img: marieiitoyo },
    { name: "Tasuku Hatanaka",  role: "Shohei Kaga (voice)",        img: tasukuhatanaka },
    { name: "Arisa Komiya",     role: "Koharu Kawasaki (voice)",    img: arisakomiya },
    { name: "Haruka Terui",     role: "Ms. Hamamoto (voice)",       img: harukaterui },
    { name: "Rikiya Koyama",    role: "Kaoru's Father (voice)",     img: rikiyakoyama },
    { name: "Seiran Kobayashi", role: "Karen Tono (voice)",         img: seirankobayashi }
  ]
},

girlwholeaptthroughtime: {
  title: "The Girl Who Leapt Through Time",
  director: "Mamoru Hosoda",
  genres: ["Animation", "Sci-Fi", "Romance"],
  pills: ["2006", "1H 38M", "IMDb 7.8", "NR"],
  overview:
    "High-school student Makoto Konno discovers that she can leap backwards through time. She uses her new power for small, everyday fixes, but soon learns that every change has a consequence for the people around her.",
  language: "Dual Audio (English, japanese)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1HTyu6UQhQUZmw8TqSkdny78e-fITIVWn/view?usp=sharing",

  accent: "58, 111, 224",
  theme: {
    buttonColor: "#3a6fe0",
    buttonGlow: "rgba(60, 116, 232, 0.5)",
    lineColor: "#a8c8f8",
    backHover: "#d84a3a",
    castHover: "#a8c8f8",
    cardHover: "#a8c8f8",
    playHover: "#5a8cf0",
    cautionColor: "#cde0fa",
    textColor: "#eff5fd",
    castRoleColor: "#8a9cbc",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(4, 10, 36, 0.97) 0%, rgba(4, 10, 36, 0.66) 46%, transparent 74%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(216, 74, 58, 0.14) 0%, transparent 55%), linear-gradient(160deg, #142a72 0%, #040a24 100%)",
    castBackground: "linear-gradient(180deg, #040a24 0%, #0a1850 100%)",
    reviewsBackground: "linear-gradient(180deg, #0a1850 0%, #142a72 60%, #1c3a8a 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596625/wp6303196-the-girl-who-leapt-through-time-wallpapers_wm3jpo.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596625/The_Girl_Who_Leapt_Through_Time_2006_evjaql.jpg",

  trailers: [
    { id: "", alt: "Official Trailer", thumb: "" },
    { id: "", alt: "Trailer Clip 2",   thumb: "" },
    { id: "", alt: "Trailer Clip 3",   thumb: "" }
  ],

  cast: [
    { name: "Riisa Naka",        role: "Makoto Konno (voice)",     img: riisanaka },
    { name: "Takuya Ishida",     role: "Chiaki Mamiya (voice)",    img: takuyaishida },
    { name: "Mitsutaka Itakura", role: "Kosuke Tsuda (voice)",     img: mitsutakaitakura },
    { name: "Ayami Kakiya",      role: "Kaho Fujitani (voice)",    img: ayamikakiya },
    { name: "Sachie Hara",       role: "Aunt Witch (voice)",       img: sachiehara }
  ]
},
clayface: {
  title: "Clayface",
  director: "James Watkins",
  genres: ["Horror", "Sci-Fi", "Thriller"],
  pills: ["2026", "1H 47M", "IMDb —", "R"],
  overview:
    "Matt Hagen, a rising actor, is attacked and left with facial wounds that surgeons can't fix. When an untested treatment from a disgraced scientist gives him the power to take on other people's shapes, his rage turns murderous as he hunts down those who wronged him.",
  language: "Dual Audio (English, Hindi)",
  caution: "Dual Audio is available when you download the movie",
  watchLink: "https://drive.google.com/file/d/1AKRhYA0TXFDyUJtQrooOD3VIRxm1TU1k/view?usp=sharing",

  accent: "212, 40, 28",
  theme: {
    buttonColor: "#d4281c",
    buttonGlow: "rgba(224, 40, 28, 0.55)",
    lineColor: "#c88050",
    backHover: "#d4281c",
    castHover: "#c88050",
    cardHover: "#c88050",
    playHover: "#ec3a2c",
    cautionColor: "#e8b088",
    textColor: "#f4ece6",
    castRoleColor: "#a69086",
    titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    heroOverlay: "linear-gradient(to top, rgba(6, 3, 2, 0.96) 0%, rgba(6, 3, 2, 0.5) 40%, transparent 66%)",
    infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(212, 40, 28, 0.24) 0%, transparent 55%), linear-gradient(160deg, #3a1a12 0%, #080403 100%)",
    castBackground: "linear-gradient(180deg, #080403 0%, #1e0e0a 100%)",
    reviewsBackground: "linear-gradient(180deg, #1e0e0a 0%, #3c1a12 55%, #5a1410 100%)"
  },

  hero: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596893/lwT6XGGLAnCOnsCtZTVrNZJUIee_t7nfim.jpg",
  poster: "https://res.cloudinary.com/dw3etjjn0/image/upload/v1797596891/mIOZxUUdbRaxrbSfA8PdehlX4Jb_ggta6j.jpg",


trailers: [
  { id: "OGO4Mqvo3jI", alt: "Official Trailer", thumb: "https://img.youtube.com/vi/OGO4Mqvo3jI/hqdefault.jpg" },
  { id: "QGNIlac1Ztw", alt: "Official Trailer 2", thumb: "https://img.youtube.com/vi/QGNIlac1Ztw/hqdefault.jpg" },
  { id: "KCR-rz0YfD4", alt: "Official Teaser", thumb: "https://img.youtube.com/vi/KCR-rz0YfD4/hqdefault.jpg" }
],
  cast: [
    { name: "Tom Rhys Harries", role: "Matt Hagen / Clayface",     img: tomrhysharries },
    { name: "Naomi Ackie",      role: "Dr. Caitlyn Corr",          img: naomiackie },
    { name: "Max Minghella",    role: "Det. John Borrelli",        img: maxminghella },
    { name: "Eddie Marsan",     role: "Frank Fitzpatrick",         img: eddiemarsan },
    { name: "David Dencik",     role: "Markos Szabo",              img: daviddencik },
    { name: "Joana Ribeiro",    role: "Mia Torrez",                img: joanaribeiro }
  ]
},

// wishdragon: {
//   title: "Wish Dragon",
//   director: "Chris Appelhans",
//   genres: ["Animation", "Adventure", "Comedy"],
//   pills: ["2021", "1H 39M", "IMDb 7.2", "PG"],
//   overview:
//     "Determined teen Din longs to reconnect with his childhood best friend, Li Na. When he meets Long, a cynical but all-powerful wish-granting dragon, he gets three wishes, and learns that real happiness isn't found in wealth.",
//   language: "Dual Audio (English, japanese)",
//   caution: "Dual Audio is available when you download the movie",
//   watchLink: "https://drive.google.com/file/d/1TDh5S9OMebkxu7bra8TE-dklrXiYKvZ-/view?usp=sharing",

//   accent: "232, 48, 128",
//   theme: {
//     buttonColor: "#e2307f",
//     buttonGlow: "rgba(236, 56, 140, 0.5)",
//     lineColor: "#c8a4f0",
//     backHover: "#e2307f",
//     castHover: "#c8a4f0",
//     cardHover: "#c8a4f0",
//     playHover: "#f0509a",
//     cautionColor: "#e2cdf8",
//     textColor: "#f8f0fa",
//     castRoleColor: "#a894c0",
//     titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
//     heroOverlay: "linear-gradient(to top, rgba(20, 10, 36, 0.97) 0%, rgba(20, 10, 36, 0.62) 44%, transparent 72%)",
//     infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(226, 48, 127, 0.2) 0%, transparent 55%), linear-gradient(160deg, #3a1c58 0%, #140a24 100%)",
//     castBackground: "linear-gradient(180deg, #140a24 0%, #261240 100%)",
//     reviewsBackground: "linear-gradient(180deg, #261240 0%, #3c1c5c 60%, #521a58 100%)"
//   },

//   hero: "wish_dragon.jpg",
//   poster: "wish_dragon_poster.jpg",

//   trailers: [
//     { id: "", alt: "Official Trailer", thumb: "" },
//     { id: "", alt: "Trailer Clip 2",   thumb: "" },
//     { id: "", alt: "Trailer Clip 3",   thumb: "" }
//   ],

//   cast: [
//     { name: "Jimmy Wong",           role: "Din (voice)",          img: jimmywong },
//     { name: "John Cho",             role: "Long (voice)",         img: johncho },
//     { name: "Constance Wu",         role: "Mrs. Song (voice)",    img: constancewu },
//     { name: "Natasha Liu Bordizzo", role: "Li Na (voice)",        img: natashaliubordizzo },
//     { name: "Jimmy O. Yang",        role: "Short Goon (voice)",   img: jimmyoyang },
//     { name: "Aaron Yoo",            role: "Pockets (voice)",      img: aaronyoo },
//     { name: "Will Yun Lee",         role: "Mr. Wong (voice)",     img: willyunlee },
//     { name: "Ronny Chieng",         role: "Pipa God (voice)",     img: ronnychieng }
//   ]
// },

// joseethetigerandthefish: {
//   title: "Josee, the Tiger and the Fish",
//   director: "Kotaro Tamura",
//   genres: ["Animation", "Drama", "Romance"],
//   pills: ["2020", "1H 38M", "IMDb —", "PG"],
//   overview:
//     "With dreams of diving abroad, college student Tsuneo takes a job assisting Josee, an artist whose imagination takes her far beyond her wheelchair. Together they push each other toward places they never thought possible.",
//   language: "Dual Audio (English, japanese)",
//   caution: "Dual Audio is available when you download the movie",
//   watchLink: "https://drive.google.com/file/d/1dUastwG6NHa9SRX2bSITXQbz6z_xJ0uD/view?usp=sharing",

//   accent: "47, 165, 154",
//   theme: {
//     buttonColor: "#2fa59a",
//     buttonGlow: "rgba(50, 176, 164, 0.5)",
//     lineColor: "#f0d060",
//     backHover: "#f0c030",
//     castHover: "#f0d060",
//     cardHover: "#f0d060",
//     playHover: "#46bcb0",
//     cautionColor: "#f6e49a",
//     textColor: "#f0f8f6",
//     castRoleColor: "#8fb0aa",
//     titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
//     heroOverlay: "linear-gradient(to top, rgba(6, 22, 22, 0.97) 0%, rgba(6, 22, 22, 0.62) 44%, transparent 72%)",
//     infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(240, 192, 48, 0.14) 0%, transparent 55%), linear-gradient(160deg, #124a46 0%, #061616 100%)",
//     castBackground: "linear-gradient(180deg, #061616 0%, #0c2c2a 100%)",
//     reviewsBackground: "linear-gradient(180deg, #0c2c2a 0%, #124a46 60%, #3a4a1a 100%)"
//   },

//   hero: "josee_the_tiger_and_the_fish.jpg",
//   poster: "josee_the_tiger_and_the_fish_poster.jpg",

//   trailers: [
//     { id: "", alt: "Official Trailer", thumb: "" },
//     { id: "", alt: "Trailer Clip 2",   thumb: "" },
//     { id: "", alt: "Trailer Clip 3",   thumb: "" }
//   ],

//   cast: [
//     { name: "Kaya Kiyohara",     role: "Josee / Kumiko Yamamura (voice)", img: kayakiyohara },
//     { name: "Taishi Nakagawa",   role: "Tsuneo Suzukawa (voice)",         img: taishinakagawa },
//     { name: "Yume Miyamoto",     role: "Mai Ninomiya (voice)",            img: yumemiyamoto },
//     { name: "Kazuyuki Okitsu",   role: "Hayato Matsuura (voice)",         img: kazuyukiokitsu },
//     { name: "Lynn",              role: "Kana Kishimoto (voice)",          img: lynn },
//     { name: "Chiemi Matsutera",  role: "Chizu Yamamura (voice)",          img: chiemimatsutera },
//     { name: "Shintaro Moriyama", role: "Nishida (voice)",                 img: shintaromoriyama }
//   ]
// },

// forestoffirefliess: {
//   title: "Into the Forest of Fireflies' Light",
//   director: "Takahiro Omori",
//   genres: ["Animation", "Fantasy", "Romance"],
//   pills: ["2011", "45M", "IMDb 7.8", "G"],
//   overview:
//     "While visiting her grandfather, six-year-old Hotaru gets lost in a mountain forest said to be home to spirits. There she meets Gin, a strange masked boy who is neither human nor spirit, and a rule that they can never touch.",
//   language: "Dual Audio (English, japanese)",
//   caution: "Dual Audio is available when you download the movie",
//   watchLink: "https://drive.google.com/file/d/1FzzHbS2A-5RdxEa26vN6LqMnquIQsFDI/view?usp=sharing",

//   accent: "200, 220, 80",
//   theme: {
//     buttonColor: "#c8dc50",
//     buttonTextColor: "#111111",
//     buttonGlow: "rgba(200, 220, 80, 0.45)",
//     lineColor: "#b8d070",
//     backHover: "#d9553a",
//     castHover: "#b8d070",
//     cardHover: "#b8d070",
//     playHover: "#dcec6c",
//     cautionColor: "#dce8a0",
//     textColor: "#eef3e4",
//     castRoleColor: "#8c9a78",
//     titleFont: "'Montserrat', 'Segoe UI', Arial, sans-serif",
//     heroOverlay: "linear-gradient(to top, rgba(4, 7, 20, 0.96) 0%, rgba(4, 7, 20, 0.5) 40%, transparent 66%)",
//     infoBackground: "radial-gradient(ellipse at 88% 110%, rgba(200, 220, 80, 0.14) 0%, transparent 55%), linear-gradient(160deg, #14264a 0%, #04071a 100%)",
//     castBackground: "linear-gradient(180deg, #04071a 0%, #0a1330 100%)",
//     reviewsBackground: "linear-gradient(180deg, #0a1330 0%, #14264a 60%, #1c3a3a 100%)"
//   },

//   hero: "forest_of_fireflies_light.jpg",
//   poster: "forest_of_fireflies_light_poster.jpg",

//   trailers: [
//     { id: "", alt: "Official Trailer", thumb: "" },
//     { id: "", alt: "Trailer Clip 2",   thumb: "" },
//     { id: "", alt: "Trailer Clip 3",   thumb: "" }
//   ],

//   cast: [
//     { name: "Ayane Sakura",      role: "Hotaru Takegawa (voice)",     img: ayanesakura },
//     { name: "Koki Uchiyama",     role: "Gin (voice)",                 img: kokiuchiyama },
//     { name: "Izumi Sawada",      role: "Hotaru's Mother (voice)",     img: izumisawada },
//     { name: "Shinpachi Tsuji",   role: "Hotaru's Grandfather (voice)", img: shinpachitsuji },
//     { name: "Hayato Taya",       role: "Ryouta (voice)",              img: hayatotaya },
//     { name: "Kanehira Yamamoto", role: "Shadow (voice)",              img: kanehirayamamoto }
//   ]
// },
}
