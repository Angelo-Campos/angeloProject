import { Check } from "lucide-react";



export default function Plans(){
    return(
        <section className="w-full h-auto mt-[100px]" data-aos="fade-down">
            <div className="container-section w-[90%] h-auto mx-auto ">
                <div className="title  flex flex-col gap-4">
                    <h2 className="font-bold text-[1.4rem] lg:text-[2rem] text-[#A9A9A9] dark:text-[#E5E5E5]">Plan</h2>
                    <p className="font-black text-[1.6rem] lg:text-[2rem] tracking-[10px] text-[#A9A9A9] dark:text-[#E5E5E5]">料金プラン</p>
                </div>
                <div className="container-cards mt-[50px] flex flex-col gap-10 lg:flex-row lg:justify-between">
                    <div className="card transition-all duration-500 cursor-pointer hover:-translate-y-7 hover:shadow-2xl hover:shadow-red-100 h-[400px] w-full border flex flex-col items-start justify-center gap-5 font-bold rounded-[20px] dark:border-white dark:shadow-xl dark:shadow-[darkgrey]">
                        <h2 className="text-[2rem] pl-4 dark:text-[#D1D1D1]">パッケージプラン</h2>
                        <span className="pl-4 dark:text-[#D1D1D1]">通常価格¥80,000/ 1回</span>
                        <span className="text-red-500 text-[1.6rem] pl-4 dark:text-[#D1D1D1]">今だけ！初回限定</span>
                        <p className="text-red-500 text-[1.6rem] pl-4 dark:text-[#D1D1D1]">¥50,000/ 1回</p>
                        <ul className="pl-4">
                            <li className="flex dark:text-[#D1D1D1]"><Check />壁打ちミーティング</li>
                            <li className="flex dark:text-[#D1D1D1]"><Check />コンセプトシート</li>
                            <li className="flex dark:text-[#D1D1D1]"><Check />デザインラフ（1-3案）</li>
                        </ul>
                        <button className="w-[95%] mx-auto py-[10px] rounded-[10px] bg-red-500 border text-[1.2rem] text-white dark:bg-red-900 dark:border-none">お問い合わせ</button>
                    </div>
                    <div className="card h-[400px] transition-all duration-500 cursor-pointer hover:-translate-y-7 hover:shadow-2xl hover:shadow-red-100 w-full border flex flex-col items-start justify-center gap-5 pl-4 font-bold rounded-[20px] dark:border-white dark:shadow-xl dark:shadow-[darkgrey]">
                        <h2 className="text-[2rem] dark:text-[#D1D1D1]">option</h2>
                        <span className="dark:text-[#D1D1D1]">必要に応じて、追加オプションも選択可能です◎ <br />（￥5,000〜） </span>
                        
                        <ul>
                            <li className="flex text-[1.2rem] dark:text-[#D1D1D1]"><Check />カラーパレット提案</li>
                            <li className="flex text-[1.2rem] dark:text-[#D1D1D1]"><Check />イメージボード作成</li>
                            <li className="flex text-[1.2rem] dark:text-[#D1D1D1]"><Check />複数画面デザイン</li>
                            <li className="flex text-[1.2rem] dark:text-[#D1D1D1]"><Check />プロトタイプ対応</li>
                            <li className="flex text-[1.2rem] dark:text-[#D1D1D1]"><Check />ドキュメント作成 etc...</li>
                        </ul>
                        <p className="dark:text-[#D1D1D1]">オプション追加をご希望の方は、お問い合わせ時にご相談ください。</p>
                    </div>
                </div>
            </div>
        </section>
    )
}